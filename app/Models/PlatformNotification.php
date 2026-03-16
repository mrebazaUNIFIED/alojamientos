<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\MorphTo;

class PlatformNotification extends Model
{
  protected $fillable = [
    'user_id',
    'type',
    'title',
    'body',
    'icon',
    'action_url',
    'notifiable_type',
    'notifiable_id',
    'is_read',
    'read_at',
  ];

  protected function casts(): array
  {
    return [
      'is_read'  => 'boolean',
      'read_at'  => 'datetime',
    ];
  }

  // ─── Helpers ──────────────────────────────────────────────────────────────

  public function markAsRead(): void
  {
    $this->update([
      'is_read' => true,
      'read_at' => now(),
    ]);
  }

  // ─── Scopes ───────────────────────────────────────────────────────────────

  public function scopeUnread($query)
  {
    return $query->where('is_read', false);
  }

  public function scopeForUser($query, int $userId)
  {
    return $query->where('user_id', $userId);
  }

  // ─── Relaciones ───────────────────────────────────────────────────────────

  public function user(): BelongsTo
  {
    return $this->belongsTo(User::class);
  }

  /** Entidad relacionada (polimórfica): Reservation, Review, etc. */
  public function notifiable(): MorphTo
  {
    return $this->morphTo();
  }
}
