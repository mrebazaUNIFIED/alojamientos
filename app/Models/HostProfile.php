<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;

class HostProfile extends Model
{
  protected $fillable = [
    'user_id',
    'balance',
    'is_verified',
    'verified_at',
    'business_name',
    'ruc',
    'bio',
    'bank_account',
    'notify_new_reservation',
    'notify_cancellation',
    'notify_review',
    'notify_low_balance',
    'low_balance_threshold',
  ];

  protected function casts(): array
  {
    return [
      'balance'                  => 'decimal:2',
      'low_balance_threshold'    => 'decimal:2',
      'is_verified'              => 'boolean',
      'verified_at'              => 'datetime',
      'notify_new_reservation'   => 'boolean',
      'notify_cancellation'      => 'boolean',
      'notify_review'            => 'boolean',
      'notify_low_balance'       => 'boolean',
    ];
  }

    // ─── Helpers ──────────────────────────────────────────────────────────────

  /** ¿Tiene saldo suficiente para operar? */
  public function hasSufficientBalance(float $amount = 0): bool
  {
    return $this->balance >= $amount;
  }

  /** ¿El saldo está por debajo del umbral de alerta? */
  public function isBalanceLow(): bool
  {
    return $this->balance <= $this->low_balance_threshold;
  }

  // ─── Relaciones ───────────────────────────────────────────────────────────

  public function user(): BelongsTo
  {
    return $this->belongsTo(User::class);
  }

  public function balanceTransactions(): HasMany
  {
    return $this->hasMany(BalanceTransaction::class, 'host_id', 'user_id');
  }
}
