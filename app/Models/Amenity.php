<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsToMany;
use App\Models\RoomTypeAmenity;

class Amenity extends Model
{
  protected $fillable = [
    'name',
    'icon',
    'is_active',
  ];

  protected function casts(): array
  {
    return [
      'is_active' => 'boolean',
    ];
  }

  // ─── Scopes ───────────────────────────────────────────────────────────────

  public function scopeActive($query)
  {
    return $query->where('is_active', true);
  }


  // ─── Relaciones ───────────────────────────────────────────────────────────

  public function properties(): BelongsToMany
  {
    return $this->belongsToMany(Property::class, 'property_amenity');
  }

  public function roomTypes(): BelongsToMany
  {
    return $this->belongsToMany(RoomType::class, 'room_type_amenity')
      ->using(RoomTypeAmenity::class);
  }
}
