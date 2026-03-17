<?php
require 'vendor/autoload.php';
$app = require_once 'bootstrap/app.php';
$kernel = $app->make(Illuminate\Contracts\Console\Kernel::class);
$kernel->bootstrap();

use App\Models\User;
use App\Models\Property;
use App\Models\RoomCategory;
use App\Models\Amenity;

echo "Starting test...\n";

try {
    $user = User::where('role', 'host')->first();
    if (!$user) {
        throw new Exception("No host user found");
    }
    Auth::login($user);
    echo "Logged in as: " . $user->email . "\n";

    echo "Fetching property...\n";
    $property = Property::where('host_id', $user->id)->firstOrFail();
    echo "Property found: " . $property->name . "\n";

    echo "Fetching categories...\n";
    $categories = RoomCategory::active()->get();
    echo "Categories count: " . $categories->count() . "\n";

    echo "Fetching amenities...\n";
    $amenities = Amenity::active()->orderBy('name')->get();
    echo "Amenities count: " . $amenities->count() . "\n";

    echo "All tests passed!\n";
} catch (\Exception $e) {
    echo "ERROR: " . $e->getMessage() . "\n";
    echo "FILE: " . $e->getFile() . " on line " . $e->getLine() . "\n";
    if (method_exists($e, 'getQuery')) {
        echo "QUERY: " . $e->getQuery() . "\n";
    }
}
