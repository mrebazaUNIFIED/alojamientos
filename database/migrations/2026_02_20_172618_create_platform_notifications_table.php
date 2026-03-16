<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

// Notificaciones internas del sistema para admin, host y guest.
// Complementa (no reemplaza) las Laravel Notifications de email.
return new class extends Migration
{
  public function up(): void
  {
    Schema::create('platform_notifications', function (Blueprint $table) {
      $table->id();

      $table->foreignId('user_id')
        ->constrained()
        ->cascadeOnDelete();

      $table->string('type');   // "new_reservation", "balance_low", "review_received"…
      $table->string('title');
      $table->text('body');
      $table->string('icon')->nullable();
      $table->string('action_url')->nullable(); // link al que lleva el click

      // Polimórfico: a qué entidad apunta
      $table->nullableMorphs('notifiable'); // notifiable_type + notifiable_id

      $table->boolean('is_read')->default(false);
      $table->timestamp('read_at')->nullable();

      $table->timestamps();

      $table->index(['user_id', 'is_read']);
    });
  }

  public function down(): void
  {
    Schema::dropIfExists('platform_notifications');
  }
};
