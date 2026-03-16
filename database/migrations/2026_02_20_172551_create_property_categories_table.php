<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

// Categorías de propiedades: Hotel, Hostal, Apart-hotel, Boutique, etc.
return new class extends Migration
{
  public function up(): void
  {
    Schema::create('property_categories', function (Blueprint $table) {
      $table->id();
      $table->string('name');           // "Hotel", "Hostal", "Apart-hotel"
      $table->string('slug')->unique();
      $table->string('icon')->nullable(); // nombre de ícono lucide
      $table->text('description')->nullable();
      $table->boolean('is_active')->default(true);
      $table->unsignedSmallInteger('sort_order')->default(0);
      $table->timestamps();
    });
  }

  public function down(): void
  {
    Schema::dropIfExists('property_categories');
  }
};
