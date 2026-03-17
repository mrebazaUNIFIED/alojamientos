<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;
use App\Models\RoomImage;
use App\Models\Reservation;

class Room extends Model
{
  protected $fillable = [
    'room_type_id',
    'room_number',
    'floor',
    'status',
    'notes',
  ];

  // ─── Helpers ──────────────────────────────────────────────────────────────

  public function isAvailable(): bool
  {
    return $this->status === 'available';
  }
  public function isOccupied(): bool
  {
    return $this->status === 'occupied';
  }
  public function inMaintenance(): bool
  {
    return $this->status === 'maintenance';
  }

  // ─── Scopes ───────────────────────────────────────────────────────────────

  public function scopeAvailable($query)
  {
    return $query->where('status', 'available');
  }

  public function scopeByStatus($query, string $status)
  {
    return $query->where('status', $status);
  }

  // ─── Relaciones ───────────────────────────────────────────────────────────

  public function roomType(): BelongsTo
  {
    return $this->belongsTo(RoomType::class);
  }

  /** Acceso rápido a la propiedad sin pasar por roomType */
  public function property()
  {
    return $this->roomType->property;
  }

  public function reservations(): HasMany
  {
    return $this->hasMany(Reservation::class);
  }

  public function images(): HasMany
  {
    return $this->hasMany(RoomImage::class)->orderBy('sort_order');
  }
}
