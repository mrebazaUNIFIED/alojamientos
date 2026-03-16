<?php

namespace App\Http\Controllers\Host;

use App\Http\Controllers\Controller;
use App\Models\RoomType;
use App\Models\RoomCategory;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Inertia\Inertia;

class HostRoomsController extends Controller
{
    // ─── Ver todas las habitaciones ─────────────────────────────────────────
    public function index()
    {
        $user = Auth::user();
        $propertyIds = $user->properties()->pluck('id');

        $rooms = RoomType::with(['category', 'property'])
            ->withCount(['rooms', 'rooms as available_rooms_count' => function ($q) {
                $q->where('status', 'available');
            }])
            ->whereIn('property_id', $propertyIds)
            ->latest()
            ->paginate(15)
            ->through(fn($rt) => [
                'id'            => $rt->id,
                'name'          => $rt->name,
                'property_name' => $rt->property->name,
                'category_name' => $rt->category ? $rt->category->name : 'General',
                'max_occupancy' => $rt->max_occupancy,
                'base_price'    => number_format((float)$rt->base_price, 2),
                'total_units'   => $rt->total_units,
                'real_rooms'    => $rt->rooms_count,          // Cuántas creadas realmente
                'available'     => $rt->available_rooms_count,
                'is_active'     => $rt->is_active,
            ]);

        // KPIs
        $totalRooms = RoomType::whereIn('property_id', $propertyIds)->sum('total_units') ?? 0;
        $activeTypes = RoomType::whereIn('property_id', $propertyIds)->where('is_active', true)->count();
        $avgPrice = RoomType::whereIn('property_id', $propertyIds)->avg('base_price') ?? 0;

        return Inertia::render('Host/Habitaciones/All', [
            'rooms' => $rooms,
            'kpis' => [
                'total_rooms'  => $totalRooms,
                'active_types' => $activeTypes,
                'avg_price'    => number_format((float)$avgPrice, 2),
            ]
        ]);
    }

    // ─── Formulario para crear una nueva ────────────────────────────────────
    public function create()
    {
        $user = Auth::user();
        $properties = $user->properties()->select('id', 'name')->get();
        $categories = RoomCategory::select('id', 'name')->get();

        return Inertia::render('Host/Habitaciones/Create', [
            'properties' => $properties,
            'categories' => $categories,
        ]);
    }

    // ─── Guardar habitación ──────────────────────────────────────────────────
    public function store(Request $request)
    {
        $request->validate([
            'property_id'      => 'required|exists:properties,id',
            'room_category_id' => 'required|exists:room_categories,id',
            'name'             => 'required|string|max:255',
            'base_price'       => 'required|numeric|min:0',
            'max_occupancy'    => 'required|integer|min:1',
            'total_units'      => 'required|integer|min:1',
        ]);

        $user = Auth::user();
        // Verificar que la propiedad es del host
        if (!$user->properties()->where('id', $request->property_id)->exists()) {
            abort(403, 'Unauthorized action.');
        }

        RoomType::create($request->all());

        return redirect()->route('host.rooms.index')->with('success', 'Habitación creada exitosamente.');
    }
}
