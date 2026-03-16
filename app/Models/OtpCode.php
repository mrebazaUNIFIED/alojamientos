<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class OtpCode extends Model
{
  protected $fillable = [
    'email',
    'code',
    'is_used',
    'expires_at',
    'attempts',
    'ip_address',
  ];

  protected function casts(): array
  {
    return [
      'is_used'    => 'boolean',
      'expires_at' => 'datetime',
    ];
  }

    // ─── Helpers ──────────────────────────────────────────────────────────────

  /** ¿El código ya expiró? */
  public function isExpired(): bool
  {
    return now()->isAfter($this->expires_at);
  }

  /** ¿El código es válido para usarse? */
  public function isValid(): bool
  {
    return !$this->is_used
      && !$this->isExpired()
      && $this->attempts < 5;
  }

  /** Marcar como usado */
  public function markAsUsed(): void
  {
    $this->update(['is_used' => true]);
  }

  /** Incrementar intentos fallidos */
  public function incrementAttempts(): void
  {
    $this->increment('attempts');
  }

    // ─── Scopes ───────────────────────────────────────────────────────────────

  /** Códigos válidos (no usados, no expirados) para un email */
  public function scopeValidForEmail($query, string $email)
  {
    return $query->where('email', $email)
      ->where('is_used', false)
      ->where('expires_at', '>', now());
  }
}
