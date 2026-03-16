<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

// Tabla que almacena los códigos OTP temporales.
// Se genera uno nuevo por cada intento de login.
// Expira a los 5 minutos y se invalida tras usarse.
return new class extends Migration
{
  public function up(): void
  {
    Schema::create('otp_codes', function (Blueprint $table) {
      $table->id();

      $table->string('email')->index();
      $table->string('code', 6);

      // Para no permitir reuso aunque no haya expirado
      $table->boolean('is_used')->default(false);

      // Expiración absoluta
      $table->timestamp('expires_at');

      // Control de intentos fallidos (máx 5 intentos)
      $table->unsignedTinyInteger('attempts')->default(0);

      // IP del solicitante (para auditoría / rate limiting)
      $table->string('ip_address', 45)->nullable();

      $table->timestamps();

      $table->index(['email', 'is_used']);
    });
  }

  public function down(): void
  {
    Schema::dropIfExists('otp_codes');
  }
};
