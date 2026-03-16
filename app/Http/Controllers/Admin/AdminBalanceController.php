<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\BalanceRechargeRequest;
use App\Models\BalanceTransaction;
use App\Models\HostProfile;
use Illuminate\Http\Request;
use Illuminate\Http\RedirectResponse;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Storage;
use Inertia\Inertia;
use Inertia\Response;
use Symfony\Component\HttpFoundation\StreamedResponse;

class AdminBalanceController extends Controller
{
  // ─── Listar todas las solicitudes ─────────────────────────────────────────

  public function index(Request $request): Response
  {
    $status = $request->get('status', 'pending');

    $allRequests = BalanceRechargeRequest::with('host')
      ->when($status !== 'all', fn($q) => $q->where('status', $status))
      ->latest()
      ->get()
      ->map(fn($r) => [
        'id' => $r->id,
        'amount' => $r->amount,
        'status' => $r->status,
        'status_label' => $r->statusLabel(),
        'admin_notes' => $r->admin_notes,
        'voucher_name' => $r->voucher_original_name,
        'created_at' => $r->created_at->format('d/m/Y H:i'),
        'reviewed_at' => $r->reviewed_at ? \Carbon\Carbon::parse($r->reviewed_at)->format('d/m/Y H:i') : null,
        'host' => [
          'id' => $r->host->id,
          'name' => $r->host->name,
          'email' => $r->host->email,
        ],
      ]);

    $counts = [
      'pending' => BalanceRechargeRequest::pending()->count(),
      'approved' => BalanceRechargeRequest::approved()->count(),
      'rejected' => BalanceRechargeRequest::rejected()->count(),
    ];

    return Inertia::render('Admin/Balance/Recharges', [
      'requests' => $allRequests,
      'counts' => $counts,
      'currentStatus' => $status,
    ]);
  }

  // ─── Ver comprobante ──────────────────────────────────────────────────────
  // Request siempre primer parámetro para consistencia en el model binding

  public function viewVoucher(Request $request, BalanceRechargeRequest $rechargeRequest): StreamedResponse
  {
    return response()->streamDownload(function () use ($rechargeRequest) {
      echo Storage::get($rechargeRequest->voucher_path);
    }, $rechargeRequest->voucher_original_name ?? 'comprobante');
  }

  // ─── Aprobar solicitud ────────────────────────────────────────────────────
  // Request $request como primer parámetro — sin esto Laravel no resuelve
  // correctamente el model binding en algunas versiones de Laravel 10

  public function approve(Request $request, BalanceRechargeRequest $rechargeRequest): RedirectResponse
  {
    if (!$rechargeRequest->isPending()) {
      return back()->withErrors(['error' => 'Esta solicitud ya fue procesada.']);
    }

    DB::transaction(function () use ($rechargeRequest) {
      /** @var \App\Models\User $admin */
      $admin = Auth::user();

      $hostProfile = HostProfile::where('user_id', $rechargeRequest->host_id)
        ->lockForUpdate()
        ->firstOrFail();

      $balanceBefore = $hostProfile->balance;
      $balanceAfter = $balanceBefore + $rechargeRequest->amount;

      $hostProfile->update(['balance' => $balanceAfter]);

      BalanceTransaction::create([
        'host_id' => $rechargeRequest->host_id,
        'type' => 'recharge',
        'amount' => $rechargeRequest->amount,
        'balance_before' => $balanceBefore,
        'balance_after' => $balanceAfter,
        'processed_by' => $admin->id,
        'payment_reference' => 'REQ-' . $rechargeRequest->id,
        'payment_method' => 'voucher',
        'notes' => 'Recarga aprobada desde solicitud #' . $rechargeRequest->id,
      ]);

      $rechargeRequest->update([
        'status' => 'approved',
        'reviewed_by' => $admin->id,
        'reviewed_at' => now(),
      ]);
    });

    return back()->with('success', "Recarga de S/ {$rechargeRequest->amount} aprobada correctamente.");
  }

  // ─── Rechazar solicitud ───────────────────────────────────────────────────

  public function reject(Request $request, BalanceRechargeRequest $rechargeRequest): RedirectResponse
  {
    if (!$rechargeRequest->isPending()) {
      return back()->withErrors(['error' => 'Esta solicitud ya fue procesada.']);
    }

    $request->validate([
      'admin_notes' => ['required', 'string', 'min:0', 'max:500'],
    ], [
      'admin_notes.required' => 'Debes indicar el motivo del rechazo.',
      'admin_notes.min' => 'El motivo debe tener al menos 1 caracter',
    ]);

    /** @var \App\Models\User $admin */
    $admin = Auth::user();

    $rechargeRequest->update([
      'status' => 'rejected',
      'admin_notes' => $request->admin_notes,
      'reviewed_by' => $admin->id,
      'reviewed_at' => now(),
    ]);

    return back()->with('success', 'Solicitud rechazada.');
  }
}
