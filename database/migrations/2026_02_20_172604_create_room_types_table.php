<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

// Tipos de habitación dentro de un hotel:
// Simple, Doble, Suite, Familiar, etc.
// Cada tipo puede tener múltiples unidades físicas (rooms)
return new class extends Migration
{
  public function up(): void
  {
    Schema::create('room_types', function (Blueprint $table) {
      $table->id();
      $table->foreignId('property_id')
        ->constrained()
        ->cascadeOnDelete();

      $table->string('name');               // "Habitación Doble", "Suite Ejecutiva"
      $table->text('description')->nullable();
      $table->string('cover_image')->nullable();

      // Capacidad
      $table->unsignedTinyInteger('capacity_adults')->default(2);
      $table->unsignedTinyInteger('capacity_children')->default(0);
      $table->unsignedSmallInteger('size_sqm')->nullable(); // m²

      // Precio base por noche (en soles)
      $table->decimal('base_price', 8, 2);
      $table->decimal('weekend_price', 8, 2)->nullable(); // precio fin de semana

      // Camas
      $table->string('bed_type')->nullable(); // "1 cama king", "2 camas twin"

      // Cuántas unidades físicas de este tipo existen
      $table->unsignedSmallInteger('total_units')->default(1);

      $table->boolean('is_active')->default(true);
      $table->unsignedSmallInteger('sort_order')->default(0);
      $table->timestamps();

      $table->index('property_id');
    });
  }

  public function down(): void
  {
    Schema::dropIfExists('room_types');
  }
};
