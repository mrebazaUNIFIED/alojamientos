<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;

class RoomCategory extends Model
{
  protected $fillable = [
    'name',
    'slug',
    'description',
    'icon',
    'is_active',
    'sort_order',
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
    return $query->where('is_active', true)->orderBy('sort_order');
  }

  // ─── Relaciones ───────────────────────────────────────────────────────────

  public function property(): BelongsTo
  {
    return $this->belongsTo(Property::class);
  }

  public function roomTypes(): HasMany
  {
    return $this->hasMany(RoomType::class);
  }
}
