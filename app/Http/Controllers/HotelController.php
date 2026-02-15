<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Inertia\Inertia;

class HotelController extends Controller
{
    //

    public function show($slug)
    {
        return Inertia::render('Hotel/HotelDetails', [
            'property' => [
                'name' => 'Hotel Demo',
                'location' => 'Lima, Perú',
                'description' => 'Hotel de prueba',
                'slug' => $slug
            ]
        ]);
    }
}
