<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class BalanceTransaction extends Model
{
  protected $fillable = [
    'host_id',
    'type',
    'amount',
    'balance_before',
    'balance_after',
    'reservation_id',
    'processed_by',
    'payment_reference',
    'payment_method',
    'notes',
  ];

  protected function casts(): array
  {
    return [
      'amount'         => 'decimal:2',
      'balance_before' => 'decimal:2',
      'balance_after'  => 'decimal:2',
    ];
  }

    // ─── Helpers ──────────────────────────────────────────────────────────────

  /** ¿Este movimiento suma saldo? */
  public function isCredit(): bool
  {
    return in_array($this->type, ['recharge', 'refund', 'adjustment']);
  }

  /** ¿Este movimiento resta saldo? */
  public function isDebit(): bool
  {
    return in_array($this->type, ['deduction', 'commission']);
  }

  /** Etiqueta legible del tipo */
  public function typeLabel(): string
  {
    return match ($this->type) {
      'recharge'   => 'Recarga de saldo',
      'deduction'  => 'Descuento por reserva',
      'refund'     => 'Devolución',
      'adjustment' => 'Ajuste manual',
      'commission' => 'Comisión plataforma',
      default      => $this->type,
    };
  }

  // ─── Scopes ───────────────────────────────────────────────────────────────

  public function scopeRecharges($query)
  {
    return $query->where('type', 'recharge');
  }

  public function scopeDeductions($query)
  {
    return $query->where('type', 'deduction');
  }

  public function scopeForHost($query, int $hostId)
  {
    return $query->where('host_id', $hostId);
  }

  // ─── Relaciones ───────────────────────────────────────────────────────────

  public function host(): BelongsTo
  {
    return $this->belongsTo(User::class, 'host_id');
  }

  public function reservation(): BelongsTo
  {
    return $this->belongsTo(Reservation::class);
  }

  public function processedBy(): BelongsTo
  {
    return $this->belongsTo(User::class, 'processed_by');
  }
}
