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
            $table->unsignedTinyInteger('guests_count')->default(1)->after('nights');
            $table->dropColumn(['adults', 'children']);
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('reservations', function (Blueprint $table) {
            $table->unsignedTinyInteger('adults')->default(1)->after('nights');
            $table->unsignedTinyInteger('children')->default(0)->after('adults');
            $table->dropColumn('guests_count');
        });
    }
};
