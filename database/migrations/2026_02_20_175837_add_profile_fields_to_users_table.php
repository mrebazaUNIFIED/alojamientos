<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

// Agrega los campos necesarios para el perfil completo del usuario
// y una columna profile_completed para saber si ya pasó por el onboarding
return new class extends Migration
{
  public function up(): void
  {
    Schema::table('users', function (Blueprint $table) {
      $table->string('gender')->nullable()->after('phone');         // 'male','female','other','prefer_not'
      $table->boolean('profile_completed')->default(false)->after('status');
    });

    // Agrega fecha_nacimiento al host_profiles también (opcional)
    Schema::table('host_profiles', function (Blueprint $table) {
      $table->string('bank_account')->nullable()->change(); // ya existe, solo aseguramos nullable
    });
  }

  public function down(): void
  {
    Schema::table('users', function (Blueprint $table) {
      $table->dropColumn(['gender', 'profile_completed']);
    });
  }
};
