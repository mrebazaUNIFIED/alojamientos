<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
  public function up(): void
  {
    Schema::table('properties', function (Blueprint $table) {
      // Eliminar columnas
      $table->dropColumn([
        'is_featured',
        'approved_at',
        'rejection_reason',
      ]);

      // approved_by tiene foreign key, hay que dropearla primero
      $table->dropForeign(['approved_by']);
      $table->dropColumn('approved_by');

      // Cambiar enum status: quitar 'pending' y 'rejected'
      $table->enum('status', ['active', 'inactive'])
        ->default('active')
        ->change();
    });
  }

  public function down(): void
  {
    Schema::table('properties', function (Blueprint $table) {
      $table->boolean('is_featured')->default(false);
      $table->timestamp('approved_at')->nullable();
      $table->text('rejection_reason')->nullable();
      $table->foreignId('approved_by')
        ->nullable()
        ->constrained('users')
        ->nullOnDelete();
      $table->enum('status', ['pending', 'active', 'rejected', 'inactive'])
        ->default('pending')
        ->change();
    });
  }
};
