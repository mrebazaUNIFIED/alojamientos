<?php

namespace App\Services;

use App\Models\OtpCode;
use App\Models\User;
use App\Mail\OtpCodeMail;
use Illuminate\Support\Facades\Mail;

class OtpService
{
  // Minutos de expiración
  const EXPIRY_MINUTES = 5;

  // Máximo de códigos que se pueden solicitar por hora (rate limit suave)
  const MAX_REQUESTS_PER_HOUR = 10;

  /**
   * Genera un OTP y lo envía al email.
   * Retorna true si se envió, false si se superó el rate limit.
   */
  public function sendOtp(string $email, string $ip = null): bool
  {
    // Rate limit: máximo MAX_REQUESTS_PER_HOUR por hora
    $recentCount = OtpCode::where('email', $email)
      ->where('created_at', '>', now()->subHour())
      ->count();

    if ($recentCount >= self::MAX_REQUESTS_PER_HOUR) {
      return false;
    }

    // Invalidar códigos anteriores no usados del mismo email
    OtpCode::where('email', $email)
      ->where('is_used', false)
      ->update(['is_used' => true]);

    // Generar código de 6 dígitos
    $code = str_pad(random_int(0, 999999), 6, '0', STR_PAD_LEFT);

    // Guardar en BD
    OtpCode::create([
      'email'      => $email,
      'code'       => $code,
      'expires_at' => now()->addMinutes(self::EXPIRY_MINUTES),
      'ip_address' => $ip,
    ]);

    // Enviar email
    Mail::to($email)->send(new OtpCodeMail($code));

    return true;
  }

  /**
   * Verifica el código ingresado.
   * Retorna el User autenticado o null si el código es inválido.
   */
  public function verifyOtp(string $email, string $code): ?User
  {
    $otp = OtpCode::validForEmail($email)
      ->where('code', $code)
      ->latest()
      ->first();

    // No existe código válido
    if (!$otp) {
      // Incrementar intentos en el último código (aunque esté expirado)
      $last = OtpCode::where('email', $email)
        ->latest()
        ->first();
      $last?->incrementAttempts();

      return null;
    }

    // Código expirado o agotó intentos
    if (!$otp->isValid()) {
      $otp->incrementAttempts();
      return null;
    }

    // Marcar como usado
    $otp->markAsUsed();

    // Buscar o crear el usuario
    $user = User::firstOrCreate(
      ['email' => $email],
      [
        'name'              => explode('@', $email)[0],
        'role'              => 'guest',
        'status'            => 'active',
        'profile_completed' => false,   // ← importante
      ]
    );

    // Actualizar último login
    $user->update(['last_login_at' => now()]);

    return $user;
  }

  /**
   * Limpia códigos expirados (llamar desde un scheduled command).
   */
  public function purgeExpired(): int
  {
    return OtpCode::where('expires_at', '<', now())->delete();
  }
}
