<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Schema;
use App\Models\Car;

class DatabaseSeeder extends Seeder
{
    /**
     * Seed the application's database.
     */
    public function run(): void
    {
        // Optional: clear existing data
        Schema::withoutForeignKeyConstraints(function () {
            Car::truncate();
            // Truncate other tables as needed
        });

        $cars = [
            [
                'name'        => 'Toyota Axio',
                'image_url'   => 'https://via.placeholder.com/400x250?text=Toyota+Axio',
                'active_days' => ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'],
            ],
            [
                'name'        => 'Toyota Noah',
                'image_url'   => 'https://via.placeholder.com/400x250?text=Toyota+Noah',
                'active_days' => ['Thu', 'Fri', 'Sat'],
            ],
            [
                'name'        => 'Toyota HiAce',
                'image_url'   => 'https://via.placeholder.com/400x250?text=Toyota+HiAce',
                'active_days' => ['Fri', 'Sat'],
            ],
            [
                'name'        => 'Toyota Premio',
                'image_url'   => 'https://via.placeholder.com/400x250?text=Toyota+Premio',
                'active_days' => ['Sat', 'Sun'],
            ],
            [
                'name'        => 'Allion',
                'image_url'   => 'https://via.placeholder.com/400x250?text=Allion',
                'active_days' => ['Mon', 'Wed', 'Sun'],
            ],
        ];

        foreach ($cars as $car) {
            Car::create($car);
        }
    }
}
