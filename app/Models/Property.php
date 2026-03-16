<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Database\Eloquent\Relations\BelongsToMany;
use Illuminate\Database\Eloquent\Relations\HasManyThrough;

class Property extends Model
{
  use SoftDeletes;

  protected $fillable = [
    'host_id',
    'name',
    'slug',
    'description',
    'cover_image',
    'address',
    'district',
    'city',
    'country',
    'latitude',
    'longitude',
    'phone',
    'email',
    'website',
    'check_in_from',
    'check_out_until',
    'cancellation_policy',
    'min_stay_nights',
    'status',
    'is_featured',
    'approved_at',
    'approved_by',
    'rejection_reason',
    'avg_rating',
    'total_reviews',
  ];

  protected function casts(): array
  {
    return [
      'is_featured' => 'boolean',
      'approved_at' => 'datetime',
      'avg_rating'  => 'decimal:2',
      'latitude'    => 'decimal:7',
      'longitude'   => 'decimal:7',
    ];
  }

  // ─── Scopes ───────────────────────────────────────────────────────────────

  public function scopeActive($query)
  {
    return $query->where('status', 'active');
  }

  public function scopeFeatured($query)
  {
    return $query->where('is_featured', true);
  }

  public function scopePending($query)
  {
    return $query->where('status', 'pending');
  }

  public function scopeByDistrict($query, string $district)
  {
    return $query->where('district', $district);
  }

  // ─── Helpers ──────────────────────────────────────────────────────────────

  public function isPending(): bool
  {
    return $this->status === 'pending';
  }
  public function isActive(): bool
  {
    return $this->status === 'active';
  }
  public function isRejected(): bool
  {
    return $this->status === 'rejected';
  }
  public function isInactive(): bool
  {
    return $this->status === 'inactive';
  }

  // ─── Relaciones ───────────────────────────────────────────────────────────

  /** Anfitrión dueño */
  public function host(): BelongsTo
  {
    return $this->belongsTo(User::class, 'host_id');
  }

  /** Admin que aprobó */
  public function approvedBy(): BelongsTo
  {
    return $this->belongsTo(User::class, 'approved_by');
  }

  /** Galería de imágenes */
  public function images(): HasMany
  {
    return $this->hasMany(PropertyImage::class)->orderBy('sort_order');
  }

  /** Imagen de portada */
  public function coverImage(): HasMany
  {
    return $this->hasMany(PropertyImage::class)->where('is_cover', true);
  }

  /** Amenities (WiFi, piscina, etc.) */
  public function amenities(): BelongsToMany
  {
    return $this->belongsToMany(Amenity::class, 'property_amenity');
  }

  /** Tipos de habitación */
  public function roomTypes(): HasMany
  {
    return $this->hasMany(RoomType::class)->orderBy('sort_order');
  }

  /**
   * Todas las habitaciones físicas del hotel.
   * Pasa por: Property → RoomType → Room
   */
  public function rooms(): HasManyThrough
  {
    return $this->hasManyThrough(Room::class, RoomType::class);
  }

  /** Todas las reservas */
  public function reservations(): HasMany
  {
    return $this->hasMany(Reservation::class);
  }

  /** Reseñas aprobadas */
  public function reviews(): HasMany
  {
    return $this->hasMany(Review::class)->where('is_approved', true);
  }

  /** Todas las reseñas (incluye no aprobadas, para moderación) */
  public function allReviews(): HasMany
  {
    return $this->hasMany(Review::class);
  }
}
