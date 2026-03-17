<?php

namespace App\Http\Controllers;

use Inertia\Inertia;
use Inertia\Response;
use Illuminate\Http\Request;
use Illuminate\Http\RedirectResponse;
use App\Models\RoomCategory;
use App\Models\RoomType;
use App\Models\RoomTypeImage;
use App\Models\Property;
use App\Models\Amenity;
use App\Models\Room;
use App\Models\RoomImage;
use App\Models\User;
use Illuminate\Support\Str;
use Illuminate\Support\Facades\Storage;

class HostRoomsController extends Controller
{
  public function index(): Response
  {
    /** @var User $user */
    $user     = auth()->user();
    $property = Property::where('host_id', $user->id)->firstOrFail();

    $rooms = RoomType::where('property_id', $property->id)
      ->with(['category', 'property'])
      ->latest()
      ->paginate(10)
      ->through(fn($rt) => [
          'id'            => $rt->id,
          'name'          => $rt->name,
          'property_name' => $rt->property->name,
          'category_name' => $rt->category ? $rt->category->name : 'General',
          'max_occupancy' => $rt->max_occupancy,
          'base_price'    => number_format((float)$rt->base_price, 2),
          'total_units'   => $rt->total_units,
          'is_active'     => $rt->is_active,
      ]);

    // KPIs
    $totalUnits = RoomType::where('property_id', $property->id)->sum('total_units') ?? 0;
    $activeTypes = RoomType::where('property_id', $property->id)->where('is_active', true)->count();
    $avgPrice = RoomType::where('property_id', $property->id)->avg('base_price') ?? 0;

    return Inertia::render('Host/Habitaciones/All', [
      'rooms' => $rooms,
      'kpis' => [
          'total_rooms'  => (int)$totalUnits,
          'active_types' => $activeTypes,
          'avg_price'    => number_format((float)$avgPrice, 2),
      ]
    ]);
  }

  public function create(): Response
  {
    /** @var User $user */
    $user     = auth()->user();
    $property = Property::where('host_id', $user->id)->firstOrFail();

    $categories = RoomCategory::active()->get();
    $amenities  = Amenity::active()->orderBy('name')->get();

    return Inertia::render('Host/Habitaciones/Add', [
      'property'   => $property,
      'categories' => $categories,
      'amenities'  => $amenities,
    ]);
  }

  public function store(Request $request): RedirectResponse
  {
    /** @var User $user */
    $user     = auth()->user();
    $property = Property::where('host_id', $user->id)->firstOrFail();

    $validated = $request->validate([
      'name'             => 'required|string|max:255',
      'description'      => 'nullable|string',
      'room_category_id' => 'nullable|exists:room_categories,id',
      'max_occupancy'    => 'required|integer|min:1',
      'size_sqm'         => 'nullable|numeric|min:0',
      'base_price'       => 'required|numeric|min:0',
      'weekend_price'    => 'nullable|numeric|min:0',
      'bed_type'         => 'required|string|max:100',
      'total_units'      => 'required|integer|min:1',
      'amenity_ids'      => 'nullable|array',
      'amenity_ids.*'    => 'integer|exists:amenities,id',
      'room_numbers'     => 'nullable|array',
      'room_numbers.*'   => 'required|string|max:20',
    ]);

    // Filter only RoomType fields to avoid mass assignment errors
    $roomTypeData = collect($validated)->only([
        'name', 'description', 'room_category_id', 'max_occupancy', 
        'size_sqm', 'base_price', 'weekend_price', 'bed_type', 'total_units'
    ])->toArray();
    
    $roomTypeData['property_id'] = $property->id;
    $roomTypeData['is_active']   = true;

    $roomType = RoomType::create($roomTypeData);

    // Sync amenities
    if (!empty($validated['amenity_ids'])) {
      $roomType->amenities()->sync($validated['amenity_ids']);
    }

    // Create individual Room records
    $roomNumbers = $validated['room_numbers'] ?? [];
    foreach ($roomNumbers as $number) {
      if (trim($number) !== '') {
        Room::create([
          'room_type_id' => $roomType->id,
          'room_number'  => trim($number),
          'status'       => 'available',
        ]);
      }
    }

    return redirect()->route('host.rooms.index')
      ->with('success', 'Tipo de habitación y unidades creadas correctamente.');
  }

  // ─── Gestión de Unidades Individuales ──────────────────────────────────────

  public function units(RoomType $roomType): Response
  {
    $roomType->load(['category', 'property']);
    $rooms = Room::where('room_type_id', $roomType->id)
      ->withCount('images')
      ->orderBy('room_number')
      ->get();

    return Inertia::render('Host/Habitaciones/Units', [
      'roomType' => $roomType,
      'rooms'    => $rooms,
    ]);
  }

  public function editUnit(Room $room): Response
  {
    $room->load(['roomType.category', 'images']);

    return Inertia::render('Host/Habitaciones/EditUnit', [
      'room' => $room,
    ]);
  }

  public function updateUnit(Request $request, Room $room): RedirectResponse
  {
    $validated = $request->validate([
      'room_number' => 'required|string|max:20',
      'status'      => 'required|in:available,occupied,maintenance,inactive',
      'notes'       => 'nullable|string',
    ]);

    $room->update($validated);

    return back()->with('success', 'Habitación actualizada.');
  }

  public function uploadImage(Request $request, Room $room): RedirectResponse
  {
    $request->validate([
      'image' => 'required|image|mimes:jpg,jpeg,png,webp|max:4096',
    ]);

    if ($request->hasFile('image')) {
      $file = $request->file('image');
      $path = $file->store("rooms/{$room->id}", 'public');

      RoomImage::create([
        'room_id'    => $room->id,
        'path'       => $path,
        'disk'       => 'public',
        'alt_text'   => "Habitación {$room->room_number}",
        'sort_order' => $room->images()->count(),
        'is_cover'   => $room->images()->count() === 0,
      ]);
    }

    return back()->with('success', 'Imagen subida.');
  }

  public function destroyImage(RoomImage $image): RedirectResponse
  {
    Storage::disk($image->disk)->delete($image->path);
    $image->delete();

    return back()->with('success', 'Imagen eliminada.');
  }

  // ─── Categorías ───────────────────────────────────────────────────────────

  public function categories(): Response
  {
    $categories = RoomCategory::withCount('roomTypes')
      ->orderBy('sort_order')
      ->get();

    return Inertia::render('Host/Categorias/Categorias', [
      'categories' => $categories,
    ]);
  }

  public function storeCategory(Request $request): RedirectResponse
  {
    $validated = $request->validate([
      'name'        => 'required|string|max:100',
      'description' => 'nullable|string|max:500',
      'icon'        => 'nullable|string|max:50',
    ]);

    RoomCategory::create([
      ...$validated,
      'slug' => Str::slug($validated['name']),
    ]);

    return back();
  }

  public function updateCategory(Request $request, RoomCategory $category): RedirectResponse
  {
    $validated = $request->validate([
      'name'        => 'required|string|max:100',
      'description' => 'nullable|string|max:500',
      'icon'        => 'nullable|string|max:50',
    ]);

    $category->update([
      ...$validated,
      'slug' => Str::slug($validated['name']),
    ]);

    return back();
  }

  public function toggleCategory(RoomCategory $category): RedirectResponse
  {
    $category->update(['is_active' => !$category->is_active]);

    return back();
  }
}
