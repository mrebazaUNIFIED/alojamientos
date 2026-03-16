<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class Review extends Model
{
  use SoftDeletes;

  protected $fillable = [
    'property_id',
    'guest_id',
    'reservation_id',
    'rating',
    'rating_cleanliness',
    'rating_location',
    'rating_service',
    'rating_value',
    'rating_amenities',
    'title',
    'body',
    'host_reply',
    'host_replied_at',
    'is_approved',
    'is_reported',
    'report_reason',
    'reported_at',
    'moderated_by',
  ];

  protected function casts(): array
  {
    return [
      'is_approved'     => 'boolean',
      'is_reported'     => 'boolean',
      'host_replied_at' => 'datetime',
      'reported_at'     => 'datetime',
    ];
  }

    // ─── Helpers ──────────────────────────────────────────────────────────────

  /** Promedio de sub-calificaciones */
  public function averageSubRatings(): float
  {
    $fields = array_filter([
      $this->rating_cleanliness,
      $this->rating_location,
      $this->rating_service,
      $this->rating_value,
      $this->rating_amenities,
    ]);

    return count($fields) ? round(array_sum($fields) / count($fields), 1) : 0;
  }

  public function hasReply(): bool
  {
    return !is_null($this->host_reply);
  }

  // ─── Scopes ───────────────────────────────────────────────────────────────

  public function scopeApproved($query)
  {
    return $query->where('is_approved', true);
  }

  public function scopeReported($query)
  {
    return $query->where('is_reported', true);
  }

  public function scopeWithoutReply($query)
  {
    return $query->whereNull('host_reply');
  }

  // ─── Relaciones ───────────────────────────────────────────────────────────

  public function property(): BelongsTo
  {
    return $this->belongsTo(Property::class);
  }

  public function guest(): BelongsTo
  {
    return $this->belongsTo(User::class, 'guest_id');
  }

  public function reservation(): BelongsTo
  {
    return $this->belongsTo(Reservation::class);
  }

  public function moderatedBy(): BelongsTo
  {
    return $this->belongsTo(User::class, 'moderated_by');
  }
}
