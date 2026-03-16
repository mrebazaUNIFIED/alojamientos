<?php

namespace App\Http\Controllers;

use App\Models\Review;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;


class HostResenasController extends Controller
{
  public function recibidas(Request $request): Response
  {
    $host = $request->user();

    // Solo propiedades de este host
    $propertyIds = $host->properties()->pluck('id');

    $reviews = Review::with(['guest:id,name', 'property:id,name', 'reservation:id,check_in,check_out'])
      ->whereIn('property_id', $propertyIds)
      ->approved()
      ->when(
        $request->search,
        fn($q, $s) =>
        $q->where(
          fn($q) =>
          $q->whereHas('guest', fn($q) => $q->where('name', 'like', "%$s%"))
            ->orWhereHas('property', fn($q) => $q->where('name', 'like', "%$s%"))
            ->orWhere('body', 'like', "%$s%")
        )
      )
      ->when($request->rating, fn($q, $r) => $q->where('rating', $r))
      ->when($request->reply === 'pending', fn($q) => $q->withoutReply())
      ->when($request->reply === 'replied', fn($q) => $q->whereNotNull('host_reply'))
      ->latest()
      ->paginate(8)
      ->withQueryString();

    $stats = [
      'total'      => Review::whereIn('property_id', $propertyIds)->approved()->count(),
      'avg_rating' => round(Review::whereIn('property_id', $propertyIds)->approved()->avg('rating'), 1) ?? 0,
      'pending'    => Review::whereIn('property_id', $propertyIds)->approved()->withoutReply()->count(),
    ];

    return Inertia::render('Host/Reseñas/Recibidas', [
      'reviews' => $reviews,
      'stats'   => $stats,
      'filters' => $request->only(['search', 'rating', 'reply']),
    ]);
  }
}
