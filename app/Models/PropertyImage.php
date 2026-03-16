<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class PropertyImage extends Model
{
  protected $fillable = [
    'property_id',
    'path',
    'caption',
    'is_cover',
    'sort_order',
  ];

  protected function casts(): array
  {
    return [
      'is_cover' => 'boolean',
    ];
  }

    // ─── Helpers ──────────────────────────────────────────────────────────────

  /** URL pública de la imagen */
  public function getUrlAttribute(): string
  {
    return asset('storage/' . $this->path);
  }

  // ─── Relaciones ───────────────────────────────────────────────────────────

  public function property(): BelongsTo
  {
    return $this->belongsTo(Property::class);
  }
}
