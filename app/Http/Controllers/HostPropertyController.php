<?php

namespace App\Http\Controllers;

use App\Models\Amenity;
use App\Models\Property;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Str;
use Inertia\Inertia;

class HostPropertyController extends Controller
{
  public function index()
  {
    /** @var User $user */
    $user     = auth()->user();
    $property = Property::where('host_id', $user->id)
      ->with('amenities')
      ->first();

    $amenities = Amenity::active()
      ->orderBy('name')
      ->get();

    return Inertia::render('Host/Propiedades/Propiedades', [
      'property'  => $property,
      'amenities' => $amenities,
    ]);
  }

  public function store(Request $request)
  {
    /** @var User $user */
    $user = auth()->user();

    if (Property::where('host_id', $user->id)->exists()) {
      return back()->withErrors(['general' => 'Ya tienes una propiedad registrada.']);
    }

    $data = $request->validate([
      'name'                => 'required|string|max:255',
      'description'         => 'required|string',
      'address'             => 'required|string|max:255',
      'district'            => 'required|string|max:100',
      'city'                => 'nullable|string|max:100',
      'phone'               => 'nullable|string|max:20',
      'email'               => 'nullable|email|max:255',
      'website'             => 'nullable|url|max:255',
      'cancellation_policy' => 'nullable|string',
      'min_stay_nights'     => 'nullable|integer|min:1',
      'latitude'            => 'nullable|numeric',
      'longitude'           => 'nullable|numeric',
      'cover_image'         => 'nullable|image|max:2048',
      'amenity_ids'         => 'nullable|array',
      'amenity_ids.*'       => 'integer|exists:amenities,id',
    ]);

    if ($request->hasFile('cover_image')) {
      $path = $request->file('cover_image')->store('properties', 'public');
      $data['cover_image'] = $path;
    } else {
      unset($data['cover_image']);
    }

    $data['host_id'] = $user->id;
    $data['slug']    = Str::slug($data['name']) . '-' . $user->id;
    $data['status']  = 'active';

    $property = Property::create($data);
    $property->amenities()->sync($request->amenity_ids ?? []);

    return redirect()->route('host.properties.index')
      ->with('success', 'Propiedad registrada');
  }

  public function edit()
  {
    /** @var User $user */
    $user      = auth()->user();
    $property  = Property::where('host_id', $user->id)->with('amenities')->firstOrFail();
    $amenities = Amenity::active()
      ->orderBy('name')
      ->get();


    return Inertia::render('Host/Propiedades/Propiedades', [
      'property'  => $property,
      'amenities' => $amenities,
      'editing'   => true,
    ]);
  }

  public function update(Request $request)
  {
    /** @var User $user */
    $user     = auth()->user();
    $property = Property::where('host_id', $user->id)->firstOrFail();

    $data = $request->validate([
      'name'                => 'required|string|max:255',
      'description'         => 'required|string',
      'address'             => 'required|string|max:255',
      'district'            => 'required|string|max:100',
      'city'                => 'nullable|string|max:100',
      'phone'               => 'nullable|string|max:20',
      'email'               => 'nullable|email|max:255',
      'website'             => 'nullable|url|max:255',
      'cancellation_policy' => 'nullable|string',
      'min_stay_nights'     => 'nullable|integer|min:1',
      'latitude'            => 'nullable|numeric',
      'longitude'           => 'nullable|numeric',
      'cover_image'         => 'nullable|image|max:2048',
      'amenity_ids'         => 'nullable|array',
      'amenity_ids.*'       => 'integer|exists:amenities,id',
    ]);

    if ($request->hasFile('cover_image')) {
      $path = $request->file('cover_image')->store('properties', 'public');
      $data['cover_image'] = $path;
    } else {
      unset($data['cover_image']);
    }

    $property->update($data);
    $property->amenities()->sync($request->amenity_ids ?? []);

    return back()->with('success', 'Propiedad actualizada correctamente.');
  }
}
