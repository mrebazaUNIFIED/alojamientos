<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

// Reseñas del huésped al hotel (property).
// Solo se puede reseñar si existe una reserva completada (checked_out).
// El anfitrión puede responder una vez.
return new class extends Migration
{
  public function up(): void
  {
    Schema::create('reviews', function (Blueprint $table) {
      $table->id();

      $table->foreignId('property_id')
        ->constrained()
        ->cascadeOnDelete();
      $table->foreignId('guest_id')
        ->constrained('users')
        ->cascadeOnDelete();
      $table->foreignId('reservation_id')
        ->constrained()
        ->cascadeOnDelete();

      // Calificaciones (1-5)
      $table->unsignedTinyInteger('rating');           // general
      $table->unsignedTinyInteger('rating_cleanliness')->nullable();
      $table->unsignedTinyInteger('rating_location')->nullable();
      $table->unsignedTinyInteger('rating_service')->nullable();
      $table->unsignedTinyInteger('rating_value')->nullable();     // relación precio/calidad
      $table->unsignedTinyInteger('rating_amenities')->nullable();

      // Contenido
      $table->string('title')->nullable();
      $table->text('body');

      // Respuesta del anfitrión
      $table->text('host_reply')->nullable();
      $table->timestamp('host_replied_at')->nullable();

      // Moderación
      $table->boolean('is_approved')->default(true);
      $table->boolean('is_reported')->default(false);
      $table->text('report_reason')->nullable();
      $table->timestamp('reported_at')->nullable();
      $table->foreignId('moderated_by')
        ->nullable()
        ->constrained('users')
        ->nullOnDelete();

      $table->timestamps();
      $table->softDeletes();

      // Un huésped solo puede reseñar una vez por reserva
      $table->unique(['reservation_id', 'guest_id']);

      $table->index(['property_id', 'is_approved']);
      $table->index('guest_id');
    });
  }

  public function down(): void
  {
    Schema::dropIfExists('reviews');
  }
};
