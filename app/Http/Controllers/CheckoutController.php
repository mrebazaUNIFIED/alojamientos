<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Inertia\Inertia;
use App\Models\Reservation;
use App\Models\Property;
use App\Models\RoomType;
use Illuminate\Support\Str;

class CheckoutController extends Controller
{
    public function __construct()
    {
        $this->middleware(['auth', 'role:guest']);
    }

    public function index()
    {
        return Inertia::render('Checkout');
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'property_id' => 'required|exists:properties,id',
            'room_type_id' => 'required|exists:room_types,id',
            'check_in' => 'required|date',
            'check_out' => 'required|date|after:check_in',
            'guests' => 'required|integer|min:1',
            'subtotal' => 'required|numeric',
            'platform_fee' => 'required|numeric',
            'total' => 'required|numeric',
            'guest_name' => 'nullable|string|max:255',
            'phone' => 'nullable|string|max:20',
            'arrival_time' => 'nullable|string',
        ]);

        $property = Property::findOrFail($validated['property_id']);
        $roomType = RoomType::findOrFail($validated['room_type_id']);

        // Calculate nights
        $checkIn = \Carbon\Carbon::parse($validated['check_in']);
        $checkOut = \Carbon\Carbon::parse($validated['check_out']);
        $nights = $checkIn->diffInDays($checkOut);
        if ($nights < 1) $nights = 1;

        // Select first available physical room of this type
        $room = $roomType->rooms()->first();
        if (!$room) {
            return response()->json(['message' => 'No hay habitaciones disponibles.'], 400);
        }

        // Calculate expires_at based on arrival_time (30 mins limit)
        $expiresAt = null;
        if ($validated['arrival_time']) {
            $arrivalTime = \Carbon\Carbon::parse($checkIn->toDateString() . ' ' . $validated['arrival_time']);
            $expiresAt = $arrivalTime->addMinutes(30);
        }

        $reservation = Reservation::create([
            'property_id' => $property->id,
            'room_type_id' => $roomType->id,
            'room_id' => $room->id,
            'guest_id' => auth()->id(),
            'guest_name' => $validated['guest_name'] ?? auth()->user()->name,
            'phone' => $validated['phone'] ?? auth()->user()->phone,
            'arrival_time' => $validated['arrival_time'],
            'expires_at' => $expiresAt,
            'check_in' => $checkIn,
            'check_out' => $checkOut,
            'nights' => $nights,
            'guests_count' => $validated['guests'],
            'subtotal' => $validated['subtotal'],
            'platform_fee' => $validated['platform_fee'],
            'total' => $validated['total'],
            'price_per_night' => $roomType->base_price,
            'status' => 'pending', // Inicia como pendiente
        ]);

        return response()->json([
            'message' => 'Reserva creada exitosamente',
            'reservation' => $reservation->load(['property', 'roomType', 'guest'])
        ]);
    }
}