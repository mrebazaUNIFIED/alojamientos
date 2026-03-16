<?php

namespace App\Http\Controllers\Guest;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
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
                    'property_name' => $res->property->name,
                    'property_slug' => $res->property->slug,
                    'property_image' => $res->property->cover_image ? asset('storage/' . $res->property->cover_image) : null,
                    'room_type' => $res->roomType->name,
                    'check_in' => $res->check_in->format('Y-m-d'),
                    'check_out' => $res->check_out->format('Y-m-d'),
                    'total' => (float) $res->total,
                    'status' => $res->status,
                    'created_at' => $res->created_at->diffForHumans(),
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
            ]
        ]);
    }
}
