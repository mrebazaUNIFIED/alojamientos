<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\BelongsToMany;
use Illuminate\Database\Eloquent\Relations\HasMany;
use App\Models\RoomTypeAmenity;
use Illuminate\Database\Eloquent\Relations\HasOne;

class RoomType extends Model
{
  protected $fillable = [
    'property_id',
    'room_category_id',      // 👈 agregado
    'name',
    'description',
    'cover_image',
    'max_occupancy',         // 👈 reemplaza capacity_adults + capacity_children
    'size_sqm',
    'base_price',
    'weekend_price',
    'bed_type',
    'total_units',
    'is_active',
    'sort_order',
  ];

  protected function casts(): array
  {
    return [
      'base_price'     => 'decimal:2',
      'weekend_price'  => 'decimal:2',
      'is_active'      => 'boolean',
    ];
  }

  // ─── Helpers ──────────────────────────────────────────────────────────────

  public function effectivePrice(\DateTime|string|null $date = null): float
  {
    if ($this->weekend_price && $date) {
      $dayOfWeek = (int) (new \DateTime($date))->format('N');
      if ($dayOfWeek >= 5) {
        return (float) $this->weekend_price;
      }
    }
    return (float) $this->base_price;
  }

  public function availableRoomsCount(): int
  {
    return $this->rooms()->where('status', 'available')->count();
  }

  // ─── Scopes ───────────────────────────────────────────────────────────────

  public function scopeActive($query)
  {
    return $query->where('is_active', true)->orderBy('sort_order');
  }

  // ─── Relaciones ───────────────────────────────────────────────────────────

  public function property(): BelongsTo
  {
    return $this->belongsTo(Property::class);
  }

  public function category(): BelongsTo        // 👈 nueva relación
  {
    return $this->belongsTo(RoomCategory::class, 'room_category_id');
  }

  public function rooms(): HasMany
  {
    return $this->hasMany(Room::class);
  }

  public function reservations(): HasMany
  {
    return $this->hasMany(Reservation::class);
  }

  public function amenities(): BelongsToMany
  {
    return $this->belongsToMany(Amenity::class, 'room_type_amenity')
      ->using(RoomTypeAmenity::class);
  }

  // Agrega esta relación en tu modelo RoomType.php
  // dentro de la sección de relaciones:

  public function images(): HasMany
  {
    return $this->hasMany(RoomTypeImage::class)->orderBy('sort_order');
  }

  public function coverImage(): HasOne
  {
    return $this->hasOne(RoomTypeImage::class)->where('is_cover', true);
  }
}
