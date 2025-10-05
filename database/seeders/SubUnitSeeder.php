<?php

namespace Database\Seeders;

use App\Models\SubUnit;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class SubUnitSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        // $subUnits = [
        //     ['name' => 'Admin', 'department_id' => 1],
        //     ['name' => 'ICT', 'department_id' => 1],
        // ];

        // foreach ($subUnits as $subUnit) {
        //     SubUnit::create($subUnit);
        // }

        $subUnits = [
            2 => ['Account', 'Procurement'], // Accounts
            1 => ['Admin', 'ICT'], // Admin & HR
            11 => ['Internal Audit', 'Internal Control'], // Audit
            3 => ['Infrastructure', 'Software Development'], // IT
            10 => ['Strategy', 'Corporate Planning'], // Management
            9 => ['Executive Support', 'Protocol'], // Md Office
            6 => ['Flight Operations', 'Ground Handling'], // Operations
            8 => ['Quality Control', 'Safety Oversight'], // Quality & Safety
            5 => ['Access Control', 'Surveillance'], // Security
            4 => ['Aircraft Maintenance', 'Engineering Support'], // Technical
            7 => ['Pilot Training', 'Cabin Crew Training'], // Training School
        ];

        foreach ($subUnits as $departmentId => $units) {
            foreach ($units as $unitName) {
                SubUnit::create([
                    'department_id' => $departmentId,
                    'name' => $unitName,
                ]);
            }
        }
    }
}
