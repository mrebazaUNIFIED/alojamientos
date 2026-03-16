<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
  public function up(): void
  {
    Schema::table('room_types', function (Blueprint $table) {
      // Agregar relación con categoría
      $table->foreignId('room_category_id')
        ->after('property_id')
        ->constrained()
        ->restrictOnDelete();

      // Reemplazar capacity_adults + capacity_children por max_occupancy
      $table->dropColumn(['capacity_adults', 'capacity_children']);
      $table->unsignedTinyInteger('max_occupancy')
        ->default(2)
        ->after('room_category_id');

      $table->index('room_category_id');
    });
  }

  public function down(): void
  {
    Schema::table('room_types', function (Blueprint $table) {
      $table->dropForeign(['room_category_id']);
      $table->dropIndex(['room_category_id']);
      $table->dropColumn(['room_category_id', 'max_occupancy']);

      $table->unsignedTinyInteger('capacity_adults')->default(2);
      $table->unsignedTinyInteger('capacity_children')->default(0);
    });
  }
};
