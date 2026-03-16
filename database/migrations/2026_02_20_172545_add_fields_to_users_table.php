<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

// Modifica la tabla users existente de Laravel Auth
// para agregar: role, phone, avatar, status
return new class extends Migration
{
  public function up(): void
  {
    Schema::table('users', function (Blueprint $table) {
      // Rol del usuario en la plataforma
      $table->enum('role', ['admin', 'host', 'guest'])
        ->default('guest')
        ->after('email');

      $table->string('phone', 20)->nullable()->after('role');
      $table->string('avatar')->nullable()->after('phone');
      $table->string('document_number', 20)->nullable()->after('avatar'); // DNI / pasaporte
      $table->enum('status', ['active', 'suspended', 'pending'])
        ->default('active')
        ->after('document_number');
      $table->timestamp('last_login_at')->nullable()->after('status');
    });
  }

  public function down(): void
  {
    Schema::table('users', function (Blueprint $table) {
      $table->dropColumn([
        'role',
        'phone',
        'avatar',
        'document_number',
        'status',
        'last_login_at',
      ]);
    });
  }
};
