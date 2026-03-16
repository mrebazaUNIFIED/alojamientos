<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
  /**
   * Run the migrations.
   */
  public function up(): void
  {
    Schema::table('room_categories', function (Blueprint $table) {
      $table->dropForeign(['property_id']);
      $table->dropColumn('property_id');
    });
  }

  public function down(): void
  {
    Schema::table('room_categories', function (Blueprint $table) {
      $table->foreignId('property_id')->nullable()->constrained()->cascadeOnDelete();
    });
  }
};
