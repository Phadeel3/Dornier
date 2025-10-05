<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use App\Models\Stations;

class StationSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $stations = [
            ['name' => 'Lagos', 'description' => 'Commercial capital'],
            ['name' => 'Abuja', 'description' => 'Commercial capital'],
            ['name' => 'Yola', 'description' => 'Commercial capital'],
            ['name' => 'Port Harcourt', 'description' => 'Center of excellence'],
            ['name' => 'Kaduna', 'description' => 'Center of excellence'],
            ['name' => 'Bonny', 'description' => 'Center of excellence'],
            ['name' => 'Maiduguri', 'description' => 'Center of excellence'],
        ];

        foreach ($stations as $station) {
            Stations::create($station);
        }
    }
}
