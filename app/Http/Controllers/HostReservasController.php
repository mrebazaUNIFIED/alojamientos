<?php

namespace App\Http\Controllers;

use App\Models\Reservation;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class HostReservasController extends Controller
{
  private function baseQuery(Request $request)
  {
    $propertyIds = $request->user()->properties()->pluck('id');

    return Reservation::with([
      'guest:id,name,email',
      'property:id,name',
      'roomType:id,name',
      'room:id,room_number',
    ])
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
}
