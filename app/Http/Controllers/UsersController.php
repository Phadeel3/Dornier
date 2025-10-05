<?php

namespace App\Http\Controllers;

use App\Models\Department;
use App\Models\Stations;
use App\Models\SubUnit;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Gate;
use Illuminate\Support\Facades\Hash;
use Inertia\Inertia;
use Inertia\Response;
use Spatie\Permission\Models\Role;

class UsersController extends Controller
{
    /**
     * Show the user's profile settings page.
     */
    public function index(Request $request): Response
    {
        if (! Gate::allows('manage-users')) {
            abort(403);
        }
        $search = $request->input('search');

        $usersQuery = User::with(['department', 'subUnit', 'station', 'roles']);

        if ($search) {
            $usersQuery->where(function ($query) use ($search) {
                $query->where('name', 'like', "%{$search}%")
                    ->orWhere('email', 'like', "%{$search}%")
                    ->orWhereHas('department', function ($q) use ($search) {
                        $q->where('name', 'like', "%{$search}%");
                    })
                    ->orWhereHas('roles', function ($q) use ($search) {
                        $q->where('name', 'like', "%{$search}%");
                    });
            });
        }

        return Inertia::render('users/index', [
            'departments' => Department::all(),
            'subUnits' => SubUnit::all(),
            'roles' => Role::all(),
            'stations' => Stations::all(),
            'users' => $usersQuery->paginate(20)->withQueryString(),
        ]);
    }

    public function store(Request $request)
    {
        $request->validate([
            'name' => 'required|string|max:255',
            'email' => 'required|string|email|max:255|unique:users',
            'password' => 'required|string|min:8',
            'role' => 'nullable|exists:roles,id',
            'department' => 'required|exists:departments,id',
            'subUnit' => 'required|exists:sub_units,id',
            'station' => 'required|exists:stations,id',
            'employeeCode' => 'required|string|max:255',
        ]);

        $user = User::create([
            'name' => $request->name,
            'email' => $request->email,
            'password' => Hash::make($request->password),
            'department_id' => $request->department,
            'sub_unit_id' => $request->subUnit,
            'station_id' => $request->station,
            'employee_code' => $request->employeeCode,
        ]);
        // $role = Role::findById($request->role);
        // $user->assignRole($role);
    }

    /**
     * Show a single user (for editing)
     */
    public function show($id)
    {
        $user = User::with(['department', 'subUnit', 'station', 'roles'])->findOrFail($id);
        
        return response()->json($user);
    }

    /**
     * Update user
     */
    public function update(Request $request, User $user)
    {
        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'email' => 'required|string|email|max:255|unique:users,email,' . $user->id,
            'employee_code' => 'nullable|string|max:255',
            'department_id' => 'nullable|exists:departments,id',
            'sub_unit_id' => 'nullable|exists:sub_units,id',
            'station_id' => 'nullable|exists:stations,id',
            'is_hod' => 'boolean',
        ]);

        $user->update([
            'name' => $validated['name'],
            'email' => $validated['email'],
            'employee_code' => $validated['employee_code'] ?? $user->employee_code,
            'department_id' => $validated['department_id'] ?? $user->department_id,
            'sub_unit_id' => $validated['sub_unit_id'] ?? $user->sub_unit_id,
            'station_id' => $validated['station_id'] ?? $user->station_id,
            'is_hod' => $validated['is_hod'] ?? $user->is_hod,
        ]);

        return redirect()->back()->with('success', 'User updated successfully.');
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy($id)
    {
        $user = User::find($id);
        $user->delete();

        return redirect()->back();
    }
}