<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Inertia\Inertia;

class SearchController extends Controller
{
    public function index(Request $request)
    {
        $filters = $request->only([
            'city',
            'startDate',
            'endDate',
            'guests'
        ]);

        // Aquí luego harás tu consulta real
        // $results = Accommodation::filter($filters)->get();

        $results = [
            [
                'id' => 1,
                'name' => 'Hotel Miraflores Premium',
                'city' => $filters['city'] ?? null,
                'price' => 120
            ]
        ];

        return Inertia::render('SearchResults', [
            'filters' => $filters,
            'results' => $results
        ]);
    }
}
