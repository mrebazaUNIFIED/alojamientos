<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Support\Facades\Storage;

class RoomTypeImage extends Model
{
  protected $table = 'room_type_images';

  protected $fillable = [
    'room_type_id',
    'path',
    'disk',
    'alt_text',
    'sort_order',
    'is_cover',
  ];

  protected $appends = ['url'];

  protected function casts(): array
  {
    return [
      'is_cover'   => 'boolean',
      'sort_order' => 'integer',
    ];
  }


  // ─── Relaciones ───────────────────────────────────────────────────────────

  public function roomType(): BelongsTo
  {
    return $this->belongsTo(RoomType::class);
  }
}
