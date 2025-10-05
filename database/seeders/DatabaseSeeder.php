<?php

namespace Database\Seeders;

use App\Models\User;
// use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    /**
     * Seed the application's database.
     */
    public function run(): void
    {
        $this->call([
            StationSeeder::class,
            DepartmentSeeder::class,
            SubUnitSeeder::class,
        ]);
        // User::factory(10)->create();

        User::factory()->create([
            'name' => 'Test User',
            'email' => 'test@example.com',
            'employee_code' => 'A7B9ZK',
            'department_id' => 1,
            'station_id' => 1,
            'sub_unit_id' => 1
        ]);
    }
}
