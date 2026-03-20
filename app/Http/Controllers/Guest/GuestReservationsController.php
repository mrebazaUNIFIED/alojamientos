<?php

namespace App\Http\Controllers\Guest;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Inertia\Inertia;
use App\Models\Reservation;

class GuestReservationsController extends Controller
{
    /**
     * List current guest's reservations
     */
    public function index(Request $request)
    {
        $guest = $request->user();

        $reservations = Reservation::where('guest_id', $guest->id)
            ->with(['property', 'roomType'])
            ->latest()
            ->get()
            ->map(function ($res) {
                return [
                    'id' => $res->id,
                    'code' => $res->code,
                    'property_id' => $res->property_id,
                    'property_name' => $res->property->name,
                    'property_slug' => $res->property->slug,
                    'property_image' => $res->property->cover_image ? asset('storage/' . $res->property->cover_image) : null,
                    'room_type' => $res->roomType->name,
                    'check_in' => $res->check_in->format('Y-m-d'),
                    'check_out' => $res->check_out->format('Y-m-d'),
                    'total' => (float) $res->total,
                    'status' => $res->status,
                    'created_at' => $res->created_at->diffForHumans(),
                    'is_reviewed' => $res->review()->exists(),
                ];
            });

        return Inertia::render('Guest/MyReservations', [
            'reservations' => $reservations
        ]);
    }

    /**
     * Show detailed view of a reservation
     */
    public function show($code, Request $request)
    {
        $reservation = Reservation::where('code', $code)
            ->where('guest_id', $request->user()->id)
            ->with(['property', 'roomType', 'room'])
            ->firstOrFail();

        return Inertia::render('Guest/ReservationDetail', [
            'reservation' => [
                'id' => $reservation->id,
                'code' => $reservation->code,
                'property' => [
                    'name' => $reservation->property->name,
                    'address' => $reservation->property->address,
                    'district' => $reservation->property->district,
                    'city' => $reservation->property->city,
                    'phone' => $reservation->property->phone,
                    'email' => $reservation->property->email,
                ],
                'room' => [
                    'type' => $reservation->roomType->name,
                    'name' => $reservation->room ? $reservation->room->name : 'Pendiente de asignar',
                ],
                'check_in' => $reservation->check_in->format('d M, Y'),
                'check_out' => $reservation->check_out->format('d M, Y'),
                'nights' => $reservation->nights,
                'adults' => $reservation->adults,
                'children' => $reservation->children,
                'total' => (float) $reservation->total,
                'status' => $reservation->status,
                'special_requests' => $reservation->special_requests,
                'guest_name' => $reservation->guest_name,
                'phone' => $reservation->phone,
                'arrival_time' => $reservation->arrival_time,
                'expires_at' => $reservation->expires_at,
            ]
        ]);
    }

    public function markArrived(Reservation $reservation, Request $request)
    {
        // Validar que la reserva pertenezca al usuario y esté confirmada
        if ($reservation->guest_id !== $request->user()->id) {
            abort(403);
        }

        if ($reservation->status !== 'confirmed') {
            return back()->with('error', 'Solo puedes marcar tu llegada en reservas confirmadas.');
        }

        // Si el host ya lo marcó, no hacer nada
        if ($reservation->arrived_at) {
            return back()->with('info', 'Tu llegada ya ha sido registrada.');
        }

        // Similar a la lógica del host, pero activada por el cliente
        $host = $reservation->property->user;
        $hostProfile = $host->hostProfile;

        $commissionPercent = \App\Models\PlatformSetting::get('commission_percent', 10);
        $commissionAmount = ($reservation->total * $commissionPercent) / 100;

        if (!$hostProfile->hasSufficientBalance($commissionAmount)) {
            // Este es un caso borde: si el host no tiene saldo y el cliente llega.
            // En este flujo, permitimos la llegada pero el host queda en saldo negativo o debemos manejarlo.
            // Por simplicidad del "flujo súper simple", permitiremos que proceda y registraremos la deuda.
        }

        \DB::transaction(function () use ($reservation, $hostProfile, $commissionAmount, $host) {
            $balanceBefore = $hostProfile->balance;
            $balanceAfter = $balanceBefore - $commissionAmount;

            $hostProfile->update(['balance' => $balanceAfter]);

            \App\Models\BalanceTransaction::create([
                'host_id' => $host->id,
                'type' => 'commission',
                'amount' => $commissionAmount,
                'balance_before' => $balanceBefore,
                'balance_after' => $balanceAfter,
                'reservation_id' => $reservation->id,
                'processed_by' => $host->id,
                'notes' => "Comisión por llegada confirmada por HUESPED (Cód: {$reservation->code})",
            ]);

            $reservation->update([
                'status' => 'checked_in',
                'arrived_at' => now(),
            ]);
        });

        return back()->with('success', '¡Llegada confirmada! Que disfrutes tu estadía.');
    }
}
