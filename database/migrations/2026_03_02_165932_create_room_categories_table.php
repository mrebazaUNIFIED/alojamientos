<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

// Categorías de habitación gestionadas por cada host
// Ej: "Suite", "Doble", "Familiar"
return new class extends Migration
{
  public function up(): void
  {
    Schema::create('room_categories', function (Blueprint $table) {
      $table->id();
      $table->foreignId('property_id')
        ->constrained()
        ->cascadeOnDelete();

      $table->string('name');            // "Suite", "Doble"
      $table->string('slug');            // "suite", "doble"
      $table->text('description')->nullable();
      $table->string('icon')->nullable();
      $table->boolean('is_active')->default(true);
      $table->unsignedSmallInteger('sort_order')->default(0);
      $table->timestamps();

      $table->index('property_id');
    });
  }

  public function down(): void
  {
    Schema::dropIfExists('room_categories');
  }
};
