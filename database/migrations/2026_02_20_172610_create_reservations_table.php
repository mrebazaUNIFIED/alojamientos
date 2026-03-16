<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

// Reservas: corazón del sistema
// El guest reserva un room_type en una propiedad,
// se le asigna una room específica al confirmar
return new class extends Migration
{
  public function up(): void
  {
    Schema::create('reservations', function (Blueprint $table) {
      $table->id();

      // Código legible para el huésped: URB-2024-000123
      $table->string('code', 20)->unique();

      // Relaciones principales
      $table->foreignId('guest_id')
        ->constrained('users')
        ->restrictOnDelete();
      $table->foreignId('property_id')
        ->constrained()
        ->restrictOnDelete();
      $table->foreignId('room_type_id')
        ->constrained()
        ->restrictOnDelete();
      $table->foreignId('room_id')
        ->nullable()           // se asigna al confirmar
        ->constrained()
        ->nullOnDelete();

      // Fechas
      $table->date('check_in');
      $table->date('check_out');
      $table->unsignedSmallInteger('nights');   // calculado al crear

      // Huéspedes
      $table->unsignedTinyInteger('adults')->default(1);
      $table->unsignedTinyInteger('children')->default(0);

      // Precios (snapshot al momento de reservar)
      $table->decimal('price_per_night', 8, 2);
      $table->decimal('subtotal', 10, 2);          // price_per_night * nights
      $table->decimal('platform_fee', 8, 2)->default(0); // comisión plataforma
      $table->decimal('total', 10, 2);

      // Estado del flujo
      $table->enum('status', [
        'pending',      // esperando confirmación
        'confirmed',    // confirmada, saldo descontado
        'checked_in',   // huésped ya llegó
        'checked_out',  // estadía completada
        'cancelled',    // cancelada
        'rejected',     // rechazada por el anfitrión
      ])->default('pending');

      // Cancelación
      $table->timestamp('cancelled_at')->nullable();
      $table->foreignId('cancelled_by')
        ->nullable()
        ->constrained('users')
        ->nullOnDelete();
      $table->text('cancellation_reason')->nullable();

      // Solicitudes especiales del huésped
      $table->text('special_requests')->nullable();

      // Quién gestionó (admin/host)
      $table->foreignId('confirmed_by')
        ->nullable()
        ->constrained('users')
        ->nullOnDelete();
      $table->timestamp('confirmed_at')->nullable();

      $table->timestamps();
      $table->softDeletes();

      // Índices para queries frecuentes
      $table->index(['property_id', 'status']);
      $table->index(['guest_id', 'status']);
      $table->index(['check_in', 'check_out']);
      $table->index('code');
    });
  }

  public function down(): void
  {
    Schema::dropIfExists('reservations');
  }
};
