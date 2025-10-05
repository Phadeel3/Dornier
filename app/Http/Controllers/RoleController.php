<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\CompanyRole;
use App\Models\User;
use Inertia\Inertia;
use Illuminate\Support\Str;

class RoleController extends Controller
{
    
    public function index()
    {
        $roles = CompanyRole::with('user')->get();
        $users = User::select('id', 'name', 'email')->get();

        return Inertia::render('roles/index', [
            'roles' => $roles,
            'users' => $users,
        ]);
    }

    public function store(Request $request)
{
    $data = $request->validate([
        'name' => ['required', 'string', 'max:255'],
        'user_id' => ['nullable', 'exists:users,id'],
    ]);

    $role = CompanyRole::updateOrCreate(
        ['role' => $data['name']],
        [
            'slug' => Str::slug($data['name']),
            'user_id' => $data['user_id'] ?? null,
        ]
    );
}
}
