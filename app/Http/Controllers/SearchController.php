<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Inertia\Inertia;
use App\Models\Property;
use App\Models\RoomType;
use Illuminate\Support\Facades\DB;

class SearchController extends Controller
{
    public function index(Request $request)
    {
        $filters = $request->only([
            'city',
            'startDate',
            'endDate',
            'guests',
            'minPrice',
            'maxPrice',
            'minRating'
        ]);

        $searchQuery = $filters['city'] ?? null;
        $minPrice = $filters['minPrice'] ?? null;
        $maxPrice = $filters['maxPrice'] ?? null;
        $minRating = $filters['minRating'] ?? null;

        // Always get all unique districts for the search autocomplete
        $districts = Property::whereNotNull('district')
            ->distinct()
            ->pluck('district')
            ->sort()
            ->values();

        // Base query
        $query = Property::with(['roomTypes' => function ($q) {
            $q->where('is_active', true);
        }, 'reviews']);

        // Search by location
        if ($searchQuery) {
            $query->where(function ($q) use ($searchQuery) {
                $q->where('district', 'like', '%' . $searchQuery . '%')
                  ->orWhere('city', 'like', '%' . $searchQuery . '%')
                  ->orWhere('address', 'like', '%' . $searchQuery . '%');
            });
        }

        // Filter by Rating
        if ($minRating) {
            $query->where('avg_rating', '>=', (float) $minRating);
        }

        // Filter by Price (on RoomTypes)
        if ($minPrice || $maxPrice) {
            $query->whereHas('roomTypes', function ($q) use ($minPrice, $maxPrice) {
                $q->where('is_active', true);
                if ($minPrice) $q->where('base_price', '>=', (float) $minPrice);
                if ($maxPrice) $q->where('base_price', '<=', (float) $maxPrice);
            });
        }

        $properties = $query->get();

        // Map and calculate minimum prices
        $results = $properties->map(function ($property) {
            $basePrices = $property->roomTypes->pluck('base_price')->filter();
            $lowestPrice = $basePrices->isNotEmpty() ? $basePrices->min() : 0;
            
            return [
                'id' => $property->id,
                'slug' => $property->slug,
                'name' => $property->name,
                'location' => ($property->district ?: 'N/A') . ', ' . ($property->city ?: 'N/A'),
                'description' => $property->description,
                'image' => $property->cover_image ? asset('storage/' . $property->cover_image) : null,
                'rating' => (float) $property->avg_rating,
                'reviewCount' => $property->total_reviews,
                'stars' => 0,
                'price' => (float) $lowestPrice,
                'originalPrice' => (float) $lowestPrice > 0 ? (float) $lowestPrice * 1.2 : null,
            ];
        })->values(); // Removed price > 0 filter to show properties without rooms yet

        return Inertia::render('SearchResults', [
            'filters' => $filters,
            'results' => $results,
            'districts' => $districts // Provide dynamic list to frontend
        ]);
    }
}
