<?php

namespace App\Http\Controllers\Guest;

use App\Http\Controllers\Controller;
use App\Models\Reservation;
use App\Models\Review;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;

class ReviewController extends Controller
{
    public function store(Request $request)
    {
        $validated = $request->validate([
            'reservation_id' => 'required|exists:reservations,id',
            'rating' => 'required|integer|min:1|max:5',
            'rating_cleanliness' => 'nullable|integer|min:1|max:5',
            'rating_location' => 'nullable|integer|min:1|max:5',
            'rating_service' => 'nullable|integer|min:1|max:5',
            'rating_value' => 'nullable|integer|min:1|max:5',
            'rating_amenities' => 'nullable|integer|min:1|max:5',
            'title' => 'nullable|string|max:100',
            'body' => 'required|string|max:1000',
        ]);

        $reservation = Reservation::findOrFail($validated['reservation_id']);

        // Verificar que la reserva sea del usuario y esté finalizada
        if ($reservation->user_id !== Auth::id()) {
            return back()->with('error', 'No tienes permiso para comentar esta reserva.');
        }

        if ($reservation->status !== 'checked_out') {
            return back()->with('error', 'Solo puedes calificar estadías finalizadas.');
        }

        // Verificar que no haya una reseña previa
        if (Review::where('reservation_id', $reservation->id)->exists()) {
            return back()->with('error', 'Ya has calificado esta estadía.');
        }

        $review = Review::create([
            'property_id' => $reservation->property_id,
            'guest_id' => Auth::id(),
            'reservation_id' => $reservation->id,
            'rating' => $validated['rating'],
            'rating_cleanliness' => $validated['rating_cleanliness'],
            'rating_location' => $validated['rating_location'],
            'rating_service' => $validated['rating_service'],
            'rating_value' => $validated['rating_value'],
            'rating_amenities' => $validated['rating_amenities'],
            'title' => $validated['title'],
            'body' => $validated['body'],
            'is_approved' => true,
        ]);

        // Actualizar estadísticas de la propiedad
        $property = $reservation->property;
        $allReviews = Review::where('property_id', $property->id)->where('is_approved', true);
        
        $property->update([
            'avg_rating' => $allReviews->avg('rating') ?: 0,
            'total_reviews' => $allReviews->count()
        ]);

        return back()->with('success', '¡Gracias por tu reseña! Nos ayuda mucho a mejorar.');
    }
}
