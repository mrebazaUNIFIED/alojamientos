<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class BalanceRechargeRequest extends Model
{
  protected $fillable = [
    'host_id',
    'amount',
    'voucher_path',
    'voucher_original_name',
    'status',
    'admin_notes',
    'reviewed_by',
    'reviewed_at',
  ];

  protected function casts(): array
  {
    return [
      'amount'      => 'decimal:2',
      'reviewed_at' => 'datetime',
    ];
  }

  // ─── Relaciones ───────────────────────────────────────────────────────────

  public function host(): BelongsTo
  {
    return $this->belongsTo(User::class, 'host_id');
  }

  public function reviewer(): BelongsTo
  {
    return $this->belongsTo(User::class, 'reviewed_by');
  }

  // ─── Scopes ───────────────────────────────────────────────────────────────

  public function scopePending($query)
  {
    return $query->where('status', 'pending');
  }

  public function scopeApproved($query)
  {
    return $query->where('status', 'approved');
  }

  public function scopeRejected($query)
  {
    return $query->where('status', 'rejected');
  }

  // ─── Helpers ──────────────────────────────────────────────────────────────

  public function isPending(): bool
  {
    return $this->status === 'pending';
  }
  public function isApproved(): bool
  {
    return $this->status === 'approved';
  }
  public function isRejected(): bool
  {
    return $this->status === 'rejected';
  }

  public function statusLabel(): string
  {
    return match ($this->status) {
      'pending'  => 'Pendiente',
      'approved' => 'Aprobado',
      'rejected' => 'Rechazado',
      default    => $this->status,
    };
  }
}
