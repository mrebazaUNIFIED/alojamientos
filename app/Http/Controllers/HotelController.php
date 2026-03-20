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
            ->with([
                'images', 
                'amenities', 
                'roomTypes' => function ($q) {
                    $q->where('is_active', true)->with(['rooms.images' => function($q) {
                        $q->orderBy('is_cover', 'desc')->orderBy('sort_order', 'asc');
                    }]);
                }, 
                'reviews' => function ($q) {
                    $q->latest()->take(10)->with('guest');
                }
            ])
            ->where('slug', $slug)
            ->firstOrFail();

        // Recopilar todas las imágenes (Propiedad + Habitaciones)
        $allImages = collect();

        // 1. Imágenes de la propiedad
        foreach ($property->images as $img) {
            $allImages->push(asset('storage/' . $img->path));
        }

        // 2. Imágenes de las habitaciones individuales
        foreach ($property->roomTypes as $rt) {
            foreach ($rt->rooms as $room) {
                foreach ($room->images as $img) {
                    $allImages->push(asset('storage/' . $img->path));
                }
            }
        }

        // Eliminar duplicados y reindexar
        $finalImages = $allImages->unique()->values();

        // Formatear datos para el frontend
        $propertyData = [
            'id' => $property->id,
            'name' => $property->name,
            'slug' => $property->slug,
            'location' => $property->district . ', ' . $property->city,
            'address' => $property->address,
            'latitude' => (float) $property->latitude,
            'longitude' => (float) $property->longitude,
            'description' => $property->description,
            'rating' => (float) $property->avg_rating,
            'reviewCount' => $property->total_reviews,
            'checkIn' => $property->check_in_from,
            'checkOut' => $property->check_out_until,
            'images' => $finalImages,
            'amenities' => $property->amenities->map(function ($amenity) {
                return [
                    'id' => $amenity->id,
                    'name' => $amenity->name,
                    'icon' => $amenity->icon,
                ];
            }),
            'roomTypes' => $property->roomTypes->map(function ($rt) {
                // Obtener una imagen representativa de las habitaciones (preferencia a is_cover)
                $firstRoomImage = $rt->rooms->pluck('images')->collapse()->first();
                return [
                    'id' => $rt->id,
                    'name' => $rt->name,
                    'description' => $rt->description,
                    'max_occupancy' => $rt->max_occupancy,
                    'base_price' => (float) $rt->base_price,
                    'image' => $firstRoomImage ? asset('storage/' . $firstRoomImage->path) : null,
                ];
            }),
            'reviews' => $property->reviews->map(function ($rv) {
                return [
                    'id' => $rv->id,
                    'author' => $rv->guest ? $rv->guest->name : 'Anónimo',
                    'avatar' => $rv->guest && $rv->guest->avatar ? asset('storage/' . $rv->guest->avatar) : null,
                    'rating' => (float) $rv->rating,
                    'rating_cleanliness' => (float) $rv->rating_cleanliness,
                    'rating_location' => (float) $rv->rating_location,
                    'rating_service' => (float) $rv->rating_service,
                    'rating_value' => (float) $rv->rating_value,
                    'rating_amenities' => (float) $rv->rating_amenities,
                    'title' => $rv->title,
                    'body' => $rv->body,
                    'date' => $rv->created_at->format('M Y'),
                ];
            }),
        ];

        return Inertia::render('Hotel/HotelDetails', [
            'property' => $propertyData
        ]);
    }
}
