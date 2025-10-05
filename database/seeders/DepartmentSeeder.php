<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use App\Models\Department;

class DepartmentSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $departments = [
            ['name' => 'Admin & Human Resources'],
            ['name' => 'Accounts'],
            ['name' => 'IT'],
            ['name' => 'Technical'],
            ['name' => 'Security'],
            ['name' => 'Operations'],
            ['name' => 'Training School'],
            ['name' => 'Quality & Safety'],
            ['name' => 'Md Office'],
            ['name' => 'Management'],
            ['name' => 'Audit'],
        ];

        foreach ($departments as $department) {
            Department::create($department);
        }
    }
}
