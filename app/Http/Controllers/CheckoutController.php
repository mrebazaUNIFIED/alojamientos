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
          'contact_email' => 'required|email',
          'contact_name' => 'required|string|max:255',
          'subtotal' => 'required|numeric',
          'guest_fee' => 'required|numeric',
          'taxes' => 'required|numeric',
          'total_price' => 'required|numeric',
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

      $reservation = Reservation::create([
          'property_id' => $property->id,
          'room_id' => $room->id,
          'user_id' => auth()->check() ? auth()->id() : null, // null if guest
          'guest_name' => $validated['contact_name'],
          'guest_email' => $validated['contact_email'],
          'booking_code' => strtoupper(Str::random(8)),
          'check_in_date' => $checkIn,
          'check_out_date' => $checkOut,
          'guests_count' => $validated['guests'],
          'total_price' => $validated['total_price'],
          'status' => 'confirmed',
          'payment_status' => 'paid',
      ]);

      return response()->json([
          'message' => 'Reserva creada exitosamente',
          'reservation' => $reservation
      ]);
  }
}
