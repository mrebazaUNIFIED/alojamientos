<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Inertia\Inertia;
use App\Models\Property;

class HotelController extends Controller
{
    //

    public function show($slug)
    {
        $property = Property::active()
            ->with(['images', 'amenities', 'roomTypes' => function ($q) {
                $q->where('is_active', true)->with('coverImage');
            }, 'reviews' => function ($q) {
                $q->latest()->take(10)->with('user');
            }])
            ->where('slug', $slug)
            ->firstOrFail();

        // Formatear datos para el frontend
        $propertyData = [
            'id' => $property->id,
            'name' => $property->name,
            'slug' => $property->slug,
            'location' => $property->district . ', ' . $property->city,
            'address' => $property->address,
            'description' => $property->description,
            'rating' => (float) $property->avg_rating,
            'reviewCount' => $property->total_reviews,
            'checkIn' => $property->check_in_from,
            'checkOut' => $property->check_out_until,
            'images' => $property->images->map(function ($img) {
                return asset('storage/' . $img->image_path);
            }),
            'amenities' => $property->amenities->map(function ($amenity) {
                return [
                    'id' => $amenity->id,
                    'name' => $amenity->name,
                    'icon' => $amenity->icon,
                ];
            }),
            'roomTypes' => $property->roomTypes->map(function ($rt) {
                return [
                    'id' => $rt->id,
                    'name' => $rt->name,
                    'description' => $rt->description,
                    'max_occupancy' => $rt->max_occupancy,
                    'base_price' => (float) $rt->base_price,
                    'image' => $rt->coverImage ? asset('storage/' . $rt->coverImage->image_path) : null,
                ];
            }),
            'reviews' => $property->reviews->map(function ($rv) {
                return [
                    'id' => $rv->id,
                    'author' => $rv->user ? $rv->user->name : 'Anónimo',
                    'avatar' => $rv->user && $rv->user->avatar ? asset('storage/' . $rv->user->avatar) : null,
                    'rating' => (float) $rv->rating,
                    'comment' => $rv->comment,
                    'date' => $rv->created_at->format('M Y'),
                ];
            }),
        ];

        return Inertia::render('Hotel/HotelDetails', [
            'property' => $propertyData
        ]);
    }
}
