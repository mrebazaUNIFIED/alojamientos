<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

// Historial de movimientos del saldo del anfitrión.
// Cada recarga o descuento por reserva queda registrado aquí.
// El saldo actual en host_profiles es la suma de estos registros.
return new class extends Migration
{
  public function up(): void
  {
    Schema::create('balance_transactions', function (Blueprint $table) {
      $table->id();

      $table->foreignId('host_id')
        ->constrained('users')
        ->cascadeOnDelete();

      // Tipo de movimiento
      $table->enum('type', [
        'recharge',       // el anfitrión recargó saldo
        'deduction',      // se descontó por reserva confirmada
        'refund',         // devolución por cancelación
        'adjustment',     // ajuste manual del admin
        'commission',     // comisión cobrada por la plataforma
      ]);

      // Monto siempre positivo; el tipo indica si suma o resta
      $table->decimal('amount', 10, 2);

      // Saldo antes y después (para auditoría)
      $table->decimal('balance_before', 10, 2);
      $table->decimal('balance_after', 10, 2);

      // Reserva relacionada (si aplica)
      $table->foreignId('reservation_id')
        ->nullable()
        ->constrained()
        ->nullOnDelete();

      // Quién procesó el movimiento
      $table->foreignId('processed_by')
        ->nullable()
        ->constrained('users')
        ->nullOnDelete();

      // Referencia de pago externo (Yape, transferencia, etc.)
      $table->string('payment_reference')->nullable();
      $table->string('payment_method')->nullable(); // "yape", "transferencia", "efectivo"

      $table->text('notes')->nullable();

      $table->timestamps();

      $table->index(['host_id', 'type']);
      $table->index('reservation_id');
    });
  }

  public function down(): void
  {
    Schema::dropIfExists('balance_transactions');
  }
};
