<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

// Perfil extendido del anfitrión:
// saldo disponible, datos de verificación y configuración de cuenta
return new class extends Migration
{
  public function up(): void
  {
    Schema::create('host_profiles', function (Blueprint $table) {
      $table->id();
      $table->foreignId('user_id')
        ->constrained()
        ->cascadeOnDelete();

      // Saldo prepagado (en soles PEN)
      $table->decimal('balance', 10, 2)->default(0.00);

      // Verificación del anfitrión
      $table->boolean('is_verified')->default(false);
      $table->timestamp('verified_at')->nullable();

      // Datos comerciales opcionales
      $table->string('business_name')->nullable();
      $table->string('ruc', 11)->nullable();          // RUC peruano
      $table->text('bio')->nullable();
      $table->string('bank_account')->nullable();

      // Notificaciones
      $table->boolean('notify_new_reservation')->default(true);
      $table->boolean('notify_cancellation')->default(true);
      $table->boolean('notify_review')->default(true);
      $table->boolean('notify_low_balance')->default(true);
      $table->decimal('low_balance_threshold', 8, 2)->default(50.00);

      $table->timestamps();
    });
  }

  public function down(): void
  {
    Schema::dropIfExists('host_profiles');
  }
};
