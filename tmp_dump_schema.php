<?php
require 'vendor/autoload.php';
$app = require_once 'bootstrap/app.php';
$kernel = $app->make(Illuminate\Contracts\Console\Kernel::class);
$kernel->bootstrap();

function dumpTable($table) {
    echo "Table: $table\n";
    try {
        $columns = Schema::getColumnListing($table);
        echo implode(', ', $columns) . "\n\n";
    } catch (\Exception $e) {
        echo "Error: " . $e->getMessage() . "\n\n";
    }
}

dumpTable('properties');
dumpTable('amenities');
dumpTable('room_categories');
dumpTable('room_types');
dumpTable('rooms');
