<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use App\Models\Department;
use App\Models\User;

class UserSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $departments = Department::with('subUnit')->get();

        foreach ($departments as $dept) {
            $subUnits = $dept->subUnit;

            User::factory()->count(10)->create([
                'department_id' => $dept->id,
                'sub_unit_id' => $subUnits->random()->id,
            ]);
        }
    }
}
