<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

// Unidades físicas de habitación: Hab. 101, 102, 201…
// Cada room pertenece a un room_type
return new class extends Migration
{
  public function up(): void
  {
    Schema::create('rooms', function (Blueprint $table) {
      $table->id();
      $table->foreignId('room_type_id')
        ->constrained()
        ->cascadeOnDelete();

      $table->string('room_number');    // "101", "202", "Suite A"
      $table->unsignedTinyInteger('floor')->nullable();
      $table->enum('status', ['available', 'occupied', 'maintenance', 'inactive'])
        ->default('available');
      $table->text('notes')->nullable(); // notas internas del anfitrión
      $table->timestamps();

      $table->index('room_type_id');
      $table->index('status');
    });
  }

  public function down(): void
  {
    Schema::dropIfExists('rooms');
  }
};
