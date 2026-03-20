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
        Schema::table('reservations', function (Blueprint $table) {
            $table->string('guest_name')->after('guest_id')->nullable()->comment('Alias o nombre del cliente');
            $table->string('phone')->after('guest_name')->nullable()->comment('Celular del cliente');
            $table->string('arrival_time')->after('check_in')->nullable()->comment('Hora estimada de llegada');
            $table->timestamp('arrived_at')->after('status')->nullable()->comment('Cuando el host marcó LLEGÓ');
            $table->timestamp('rejected_at')->nullable();
            $table->text('rejection_reason')->nullable();
            $table->timestamp('expires_at')->nullable()->comment('Hora límite para llegar');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('reservations', function (Blueprint $table) {
            $table->dropColumn(['guest_name', 'phone', 'arrival_time', 'arrived_at', 'rejected_at', 'rejection_reason', 'expires_at']);
        });
    }
};
