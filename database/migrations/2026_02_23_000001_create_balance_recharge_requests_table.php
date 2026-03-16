<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
  public function up(): void
  {
    Schema::create('balance_recharge_requests', function (Blueprint $table) {
      $table->id();
      $table->foreignId('host_id')->constrained('users')->cascadeOnDelete();
      $table->decimal('amount', 10, 2);                          // Monto solicitado
      $table->string('voucher_path');                             // Ruta del comprobante subido
      $table->string('voucher_original_name')->nullable();       // Nombre original del archivo
      $table->enum('status', ['pending', 'approved', 'rejected'])->default('pending');
      $table->text('admin_notes')->nullable();                    // Motivo de rechazo u observaciones
      $table->foreignId('reviewed_by')->nullable()->constrained('users')->nullOnDelete();
      $table->timestamp('reviewed_at')->nullable();
      $table->timestamps();
    });
  }

  public function down(): void
  {
    Schema::dropIfExists('balance_recharge_requests');
  }
};
