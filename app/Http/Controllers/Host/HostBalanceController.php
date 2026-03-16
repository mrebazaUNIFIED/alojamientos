<?php

namespace App\Http\Controllers\Host;

use App\Http\Controllers\Controller;
use App\Models\BalanceRechargeRequest;
use App\Models\BalanceTransaction;
use App\Models\HostProfile;
use Illuminate\Http\Request;
use Illuminate\Http\RedirectResponse;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Carbon;
use Inertia\Inertia;
use Inertia\Response;
use Symfony\Component\HttpFoundation\StreamedResponse;

class HostBalanceController extends Controller
{
  // ─── Ver saldo y solicitudes ──────────────────────────────────────────────

  public function index(): Response
  {
    /** @var \App\Models\User $user */
    $user = Auth::user();

    $hostProfile = HostProfile::where('user_id', $user->id)->first();

    $requests = BalanceRechargeRequest::where('host_id', $user->id)
      ->latest()
      ->get()
      ->map(fn($r) => [
        'id'           => $r->id,
        'amount'       => $r->amount,
        'status'       => $r->status,
        'status_label' => $r->statusLabel(),
        'admin_notes'  => $r->admin_notes,
        'voucher_name' => $r->voucher_original_name,
        'created_at'   => $r->created_at instanceof \DateTimeInterface
          ? $r->created_at->format('d/m/Y H:i')
          : Carbon::parse($r->created_at)->format('d/m/Y H:i'),
        'reviewed_at'  => $r->reviewed_at
          ? (
            $r->reviewed_at instanceof \DateTimeInterface
            ? $r->reviewed_at->format('d/m/Y H:i')
            : Carbon::parse($r->reviewed_at)->format('d/m/Y H:i')
          )
          : null,
      ]);

    return Inertia::render('Host/Balance/Index', [
      'balance'  => $hostProfile?->balance ?? 0,
      'requests' => $requests,
    ]);
  }

  // ─── Solicitar recarga ────────────────────────────────────────────────────

  public function store(Request $request): RedirectResponse
  {
    $request->validate([
      'amount'  => ['required', 'numeric', 'min:10', 'max:50000'],
      'voucher' => ['required', 'file', 'mimes:jpg,jpeg,png,pdf', 'max:5120'],
    ], [
      'amount.required'  => 'Ingresa el monto a recargar.',
      'amount.min'       => 'El monto mínimo es S/ 10.',
      'amount.max'       => 'El monto máximo es S/ 50,000.',
      'voucher.required' => 'Debes subir el comprobante de pago.',
      'voucher.mimes'    => 'El comprobante debe ser JPG, PNG o PDF.',
      'voucher.max'      => 'El comprobante no puede pesar más de 5MB.',
    ]);

    /** @var \App\Models\User $user */
    $user = Auth::user();

    $hasPending = BalanceRechargeRequest::where('host_id', $user->id)
      ->pending()
      ->exists();

    if ($hasPending) {
      return back()->withErrors([
        'amount' => 'Ya tienes una solicitud pendiente. Espera a que sea procesada.',
      ]);
    }

    $path = $request->file('voucher')->store('vouchers');

    BalanceRechargeRequest::create([
      'host_id'               => $user->id,
      'amount'                => $request->amount,
      'voucher_path'          => $path,
      'voucher_original_name' => $request->file('voucher')->getClientOriginalName(),
      'status'                => 'pending',
    ]);

    return back()->with('success', 'Solicitud enviada. El administrador la revisará pronto.');
  }

  // ─── Descargar comprobante ────────────────────────────────────────────────

  public function downloadVoucher(Request $request, BalanceRechargeRequest $rechargeRequest): StreamedResponse
  {
    /** @var \App\Models\User $user */
    $user = Auth::user();

    abort_if($rechargeRequest->host_id !== $user->id, 403);

    return response()->streamDownload(function () use ($rechargeRequest) {
      echo Storage::get($rechargeRequest->voucher_path);
    }, $rechargeRequest->voucher_original_name ?? 'comprobante');
  }

  // ─── Historial de descuentos / movimientos de saldo ──────────────────────────

  public function history(Request $request): Response
  {
    /** @var \App\Models\User $user */
    $user = Auth::user();
    $hostProfile = HostProfile::where('user_id', $user->id)->first();

    $transactions = BalanceTransaction::where('host_id', $user->id)
      ->latest()
      ->paginate(20)
      ->through(fn($t) => [
        'id'             => $t->id,
        'type'           => $t->type,
        'type_label'     => $t->typeLabel(),
        'is_credit'      => $t->isCredit(),
        'amount'         => number_format(abs((float)$t->amount), 2),
        'balance_before' => number_format((float)$t->balance_before, 2),
        'balance_after'  => number_format((float)$t->balance_after, 2),
        'notes'          => $t->notes,
        'date'           => $t->created_at->format('d M Y, H:i'),
      ]);

    return Inertia::render('Host/Balance/Descuentos', [
      'transactions' => $transactions,
      'balance'      => 'S/ ' . number_format((float)($hostProfile?->balance ?? 0), 2),
    ]);
  }
}
