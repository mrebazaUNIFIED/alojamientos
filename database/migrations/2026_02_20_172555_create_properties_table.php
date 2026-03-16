<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

// Propiedades / Hoteles publicados por los anfitriones
return new class extends Migration
{
  public function up(): void
  {
    Schema::create('properties', function (Blueprint $table) {
      $table->id();

      // Relaciones
      $table->foreignId('host_id')
        ->constrained('users')
        ->cascadeOnDelete();
      $table->foreignId('category_id')
        ->constrained('property_categories')
        ->restrictOnDelete();

      // Información básica
      $table->string('name');
      $table->string('slug')->unique();
      $table->text('description');
      $table->string('cover_image')->nullable();

      // Ubicación (Lima)
      $table->string('address');
      $table->string('district');        // Miraflores, San Isidro, Barranco…
      $table->string('city')->default('Lima');
      $table->string('country')->default('PE');
      $table->decimal('latitude', 10, 7)->nullable();
      $table->decimal('longitude', 10, 7)->nullable();

      // Contacto del hotel
      $table->string('phone', 20)->nullable();
      $table->string('email')->nullable();
      $table->string('website')->nullable();

      // Políticas
      $table->time('check_in_from')->default('14:00');
      $table->time('check_out_until')->default('12:00');
      $table->text('cancellation_policy')->nullable();
      $table->unsignedTinyInteger('min_stay_nights')->default(1);

      // Estado en la plataforma
      $table->enum('status', ['pending', 'active', 'rejected', 'inactive'])
        ->default('pending');
      $table->boolean('is_featured')->default(false);
      $table->timestamp('approved_at')->nullable();
      $table->foreignId('approved_by')
        ->nullable()
        ->constrained('users')
        ->nullOnDelete();
      $table->text('rejection_reason')->nullable();

      // Calificación promedio (se actualiza con trigger/observer)
      $table->decimal('avg_rating', 3, 2)->default(0.00);
      $table->unsignedInteger('total_reviews')->default(0);

      $table->timestamps();
      $table->softDeletes();

      // Índices útiles para búsqueda
      $table->index(['status', 'is_featured']);
      $table->index('district');
      $table->index('host_id');
    });
  }

  public function down(): void
  {
    Schema::dropIfExists('properties');
  }
};
