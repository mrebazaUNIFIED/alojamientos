<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

// Catálogo de amenities: WiFi, Piscina, Estacionamiento, etc.
// Se relaciona con propiedades via property_amenity (pivot)
return new class extends Migration
{
  public function up(): void
  {
    Schema::create('amenities', function (Blueprint $table) {
      $table->id();
      $table->string('name');
      $table->string('icon')->nullable();   // nombre ícono lucide
      $table->string('group')->nullable();   // "Servicios", "Comodidades", "Seguridad"
      $table->boolean('is_active')->default(true);
      $table->timestamps();
    });

    // Tabla pivot: qué amenities tiene cada propiedad
    Schema::create('property_amenity', function (Blueprint $table) {
      $table->foreignId('property_id')->constrained()->cascadeOnDelete();
      $table->foreignId('amenity_id')->constrained()->cascadeOnDelete();
      $table->primary(['property_id', 'amenity_id']);
    });
  }

  public function down(): void
  {
    Schema::dropIfExists('property_amenity');
    Schema::dropIfExists('amenities');
  }
};
