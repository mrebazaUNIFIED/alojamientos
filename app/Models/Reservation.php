<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasOne;

class Reservation extends Model
{
  use SoftDeletes;

  protected $fillable = [
    'code',
    'guest_id',
    'property_id',
    'room_type_id',
    'room_id',
    'check_in',
    'check_out',
    'nights',
    'guests_count',
    'price_per_night',
    'subtotal',
    'platform_fee',
    'total',
    'guest_name',
    'phone',
    'arrival_time',
    'arrived_at',
    'rejected_at',
    'rejection_reason',
    'expires_at',
    'status',
    'cancelled_at',
    'cancelled_by',
    'cancellation_reason',
    'special_requests',
    'confirmed_by',
    'confirmed_at',
  ];

  protected function casts(): array
  {
    return [
      'check_in'        => 'date',
      'check_out'       => 'date',
      'price_per_night' => 'decimal:2',
      'subtotal'        => 'decimal:2',
      'platform_fee'    => 'decimal:2',
      'total'           => 'decimal:2',
      'cancelled_at'    => 'datetime',
      'confirmed_at'    => 'datetime',
      'arrived_at'      => 'datetime',
      'rejected_at'     => 'datetime',
      'expires_at'      => 'datetime',
    ];
  }

  // ─── Boot: generar código único ───────────────────────────────────────────

  protected static function booted(): void
  {
    static::creating(function (Reservation $reservation) {
      if (empty($reservation->code)) {
        $reservation->code = self::generateCode($reservation->property);
      }
    });
  }

  public static function generateCode($property = null): string
  {
    $prefix = 'URB';
    if ($property && $property->district) {
        $prefix = strtoupper(substr(preg_replace('/[^a-zA-Z]/', '', $property->district), 0, 3));
    }

    do {
      $code = $prefix . '-' . random_int(1000, 9999);
    } while (self::where('code', $code)->exists());

    return $code;
  }

  // ─── Helpers de estado ────────────────────────────────────────────────────

  public function isPending(): bool
  {
    return $this->status === 'pending';
  }
  public function isConfirmed(): bool
  {
    return $this->status === 'confirmed';
  }
  public function isCheckedIn(): bool
  {
    return $this->status === 'checked_in';
  }
  public function isCheckedOut(): bool
  {
    return $this->status === 'checked_out';
  }
  public function isCancelled(): bool
  {
    return $this->status === 'cancelled';
  }
  public function isCompleted(): bool
  {
    return $this->status === 'checked_out';
  }

  /** ¿Se puede cancelar todavía? */
  public function canBeCancelled(): bool
  {
    return in_array($this->status, ['pending', 'confirmed']);
  }

  /** ¿El huésped puede dejar reseña? */
  public function canBeReviewed(): bool
  {
    return $this->isCompleted() && !$this->review()->exists();
  }

  // ─── Scopes ───────────────────────────────────────────────────────────────

  public function scopePending($query)
  {
    return $query->where('status', 'pending');
  }
  public function scopeConfirmed($query)
  {
    return $query->where('status', 'confirmed');
  }
  public function scopeCancelled($query)
  {
    return $query->where('status', 'cancelled');
  }
  public function scopeCompleted($query)
  {
    return $query->where('status', 'checked_out');
  }

  public function scopeUpcoming($query)
  {
    return $query->whereIn('status', ['confirmed', 'checked_in'])
      ->where('check_in', '>=', now()->toDateString());
  }

  // ─── Relaciones ───────────────────────────────────────────────────────────

  public function guest(): BelongsTo
  {
    return $this->belongsTo(User::class, 'guest_id');
  }

  public function property(): BelongsTo
  {
    return $this->belongsTo(Property::class);
  }

  public function roomType(): BelongsTo
  {
    return $this->belongsTo(RoomType::class);
  }

  public function room(): BelongsTo
  {
    return $this->belongsTo(Room::class);
  }

  public function cancelledBy(): BelongsTo
  {
    return $this->belongsTo(User::class, 'cancelled_by');
  }

  public function confirmedBy(): BelongsTo
  {
    return $this->belongsTo(User::class, 'confirmed_by');
  }

  /** Reseña asociada a esta reserva */
  public function review(): HasOne
  {
    return $this->hasOne(Review::class);
  }

  /** Transacción de saldo generada al confirmar */
  public function balanceTransaction(): HasOne
  {
    return $this->hasOne(BalanceTransaction::class);
  }
}
