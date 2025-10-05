<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use App\Models\User;
use App\Models\CompanyRole;
use Illuminate\Support\Str;

class RolesSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $roles = [
            'Executive Director',
            'Managing Director',
            'Financial Controller',
            'Chief Accountant',
            'Senior Accountant',
            'Internal Control',
        ];

        $userIds = User::pluck('id')->toArray();

        foreach ($roles as $role) {
            CompanyRole::create([
                'role'    => $role,
                'slug'    => Str::slug($role),
                'user_id' => $userIds[array_rand($userIds)], // pick random user
            ]);
        }
    }
}
