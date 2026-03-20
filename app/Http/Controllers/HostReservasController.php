<?php

namespace App\Http\Controllers;

use App\Models\Reservation;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Inertia\Inertia;
use Inertia\Response;

class HostReservasController extends Controller
{
  private function baseQuery(Request $request)
  {
    $propertyIds = $request->user()->properties()->pluck('id');

    return Reservation::with([
      'guest:id,name,email',
      'property:id,name,district',
      'roomType:id,name',
      'room:id,room_number',
    ])
    ->select('reservations.*')
      ->whereIn('property_id', $propertyIds)
      ->when(
        $request->search,
        function ($q, $s) {
          $q->where(function ($q) use ($s) {
            $q->where('code', 'like', "%$s%")
              ->orWhereHas('guest', function ($q) use ($s) {
                $q->where('name', 'like', "%$s%");
              })
              ->orWhereHas('property', function ($q) use ($s) {
                $q->where('name', 'like', "%$s%");
              });
          });
        }
      );
  }

  public function upcoming(Request $request): Response
  {
    $reservations = $this->baseQuery($request)
      ->whereIn('status', ['pending', 'confirmed'])
      ->where('check_in', '>', now())
      ->orderBy('check_in')
      ->paginate(10)
      ->appends($request->query());

    return Inertia::render('Host/Reservas/Proximas', [
      'reservations' => $reservations,
      'filters'      => $request->only('search'),
    ]);
  }

  public function active(Request $request): Response
  {
    $reservations = $this->baseQuery($request)
      ->whereIn('status', ['confirmed', 'checked_in'])
      ->where('check_in', '<=', now())
      ->where('check_out', '>=', now())
      ->orderBy('check_out')
      ->paginate(10)
      ->appends($request->query());

    return Inertia::render('Host/Reservas/Activas', [
      'reservations' => $reservations,
      'filters'      => $request->only('search'),
    ]);
  }

  public function history(Request $request): Response
  {
    $reservations = $this->baseQuery($request)
      ->where('status', 'checked_out')
      ->orderByDesc('check_out')
      ->paginate(10)
      ->appends($request->query());

    return Inertia::render('Host/Reservas/Historial', [
      'reservations' => $reservations,
      'filters'      => $request->only('search'),
    ]);
  }

  public function cancelled(Request $request): Response
  {
    $reservations = $this->baseQuery($request)
      ->whereIn('status', ['cancelled', 'rejected'])
      ->orderByDesc('cancelled_at')
      ->paginate(10)
      ->appends($request->query());

    return Inertia::render('Host/Reservas/Cancelaciones', [
      'reservations' => $reservations,
      'filters'      => $request->only('search'),
    ]);
  }

  public function accept(Reservation $reservation)
  {
    $reservation->update([
        'status' => 'confirmed',
        'confirmed_at' => now(),
        'confirmed_by' => auth()->id(),
    ]);

    return back()->with('success', 'Reserva aceptada correctamente.');
  }

  public function reject(Reservation $reservation, Request $request)
  {
    $request->validate([
        'reason' => 'required|string|max:500',
    ]);

    $reservation->update([
        'status' => 'rejected',
        'rejected_at' => now(),
        'rejection_reason' => $request->reason,
    ]);

    return back()->with('success', 'Reserva rechazada.');
  }

  public function markArrived(Reservation $reservation)
  {
    // Solo si está confirmada
    if ($reservation->status !== 'confirmed') {
        return back()->with('error', 'La reserva debe estar confirmada para marcar llegada.');
    }

    $host = auth()->user();
    $hostProfile = $host->hostProfile;

    // Calcular Comisión
    $commissionPercent = \App\Models\PlatformSetting::get('commission_percent', 10);
    $commissionAmount = ($reservation->total * $commissionPercent) / 100;

    // Verificar saldo
    if (!$hostProfile->hasSufficientBalance($commissionAmount)) {
        return back()->with('error', 'Saldo insuficiente para procesar la comisión de esta reserva.');
    }

    \DB::transaction(function () use ($reservation, $hostProfile, $commissionAmount, $host) {
        $balanceBefore = $hostProfile->balance;
        $balanceAfter = $balanceBefore - $commissionAmount;

        // 1. Actualizar saldo del host
        $hostProfile->update(['balance' => $balanceAfter]);

        // 2. Crear transacción
        \App\Models\BalanceTransaction::create([
            'host_id' => $host->id,
            'type' => 'commission',
            'amount' => $commissionAmount,
            'balance_before' => $balanceBefore,
            'balance_after' => $balanceAfter,
            'reservation_id' => $reservation->id,
            'processed_by' => $host->id,
            'notes' => "Comisión por llegada de huésped (Cód: {$reservation->code})",
        ]);

        // 3. Marcar reserva como LLEGÓ (checked_in)
        $reservation->update([
            'status' => 'checked_in',
            'arrived_at' => now(),
        ]);
    });

    return back()->with('success', '¡Llegada confirmada! Se ha descontado la comisión del saldo.');
  }
}
