<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Foundation\Auth\User as Authenticatable;
use Illuminate\Notifications\Notifiable;
use Illuminate\Database\Eloquent\Relations\HasOne;
use Illuminate\Database\Eloquent\Relations\HasMany;

class User extends Authenticatable
{
  use HasFactory, Notifiable;

  protected $fillable = [
    'name',
    'email',
    'password',
    'role',
    'phone',
    'avatar',
    'document_number',
    'gender',
    'status',
    'last_login_at',
    'profile_completed'
  ];

  protected $hidden = [
    'password',
    'remember_token',
  ];

  protected function casts(): array
  {
    return [
      'email_verified_at' => 'datetime',
      'last_login_at' => 'datetime',
      'password' => 'hashed',
      'profile_completed' => 'boolean',
    ];
  }

  // ─── Helpers de rol ───────────────────────────────────────────────────────

  public function isAdmin(): bool
  {
    return $this->role === 'admin';
  }

  public function isHost(): bool
  {
    return $this->role === 'host';
  }

  public function isGuest(): bool
  {
    return $this->role === 'guest';
  }

  public function isActive(): bool
  {
    return $this->status === 'active';
  }

		// ─── Relaciones ───────────────────────────────────────────────────────────

  /** Perfil extendido del anfitrión */
  public function hostProfile(): HasOne
  {
    return $this->hasOne(HostProfile::class);
  }

  /** Propiedades que publica este anfitrión */
  public function properties(): HasMany
  {
    return $this->hasMany(Property::class, 'host_id');
  }

  /** Reservas que hizo este usuario como huésped */
  public function reservations(): HasMany
  {
    return $this->hasMany(Reservation::class, 'guest_id');
  }

  /** Reseñas escritas por este usuario */
  public function reviews(): HasMany
  {
    return $this->hasMany(Review::class, 'guest_id');
  }

  /** Movimientos de saldo (como anfitrión) */
  public function balanceTransactions(): HasMany
  {
    return $this->hasMany(BalanceTransaction::class, 'host_id');
  }

  /** Notificaciones internas */
  public function platformNotifications(): HasMany
  {
    return $this->hasMany(PlatformNotification::class);
  }
}
