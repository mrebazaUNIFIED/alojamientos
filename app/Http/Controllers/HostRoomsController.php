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
use App\Models\User;
use Illuminate\Support\Str;

class HostRoomsController extends Controller
{
  public function index(): Response
  {
    /** @var User $user */
    $user     = auth()->user();
    $property = Property::where('host_id', $user->id)->firstOrFail();

    $roomTypes = RoomType::where('property_id', $property->id)
      ->with(['category', 'images', 'amenities'])
      ->active()
      ->get();

    return Inertia::render('Host/Habitaciones/All', [
      'roomTypes' => $roomTypes,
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

    $data = $request->validate([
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
      'images'           => 'nullable|array|max:10',
      'images.*'         => 'image|mimes:jpg,jpeg,png,webp|max:4096',
    ]);

    $data['property_id'] = $property->id;
    $data['is_active']   = true;

    $roomType = RoomType::create($data);

    // Sync amenities
    $roomType->amenities()->sync($request->amenity_ids ?? []);

    // Store images
    if ($request->hasFile('images')) {
      foreach ($request->file('images') as $index => $file) {
        $path = $file->store("room-types/{$roomType->id}", 'public');

        RoomTypeImage::create([
          'room_type_id' => $roomType->id,
          'path'         => $path,
          'disk'         => 'public',
          'alt_text'     => $roomType->name,
          'sort_order'   => $index,
          'is_cover'     => $index === 0,
        ]);
      }
    }

    return redirect()->route('host.rooms.index')
      ->with('success', 'Tipo de habitación creado correctamente.');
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
