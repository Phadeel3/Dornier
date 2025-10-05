<?php

namespace App\Http\Controllers;

use App\Models\Department;
use Inertia\Inertia;
use Illuminate\Http\Request;

class DepartmentController extends Controller
{
    public function index()
    {
        return Inertia::render('departments/index', [
            'departments' => Department::with('head')->withCount('members')->get(),
        ]);
    }

    public function show($id)
    {
        $department = Department::with('head', 'members', 'members.subUnit')->findOrFail($id);
        return Inertia::render('departments/show', [
            'department' => $department,
        ]);
    }

    public function updateHead(Request $request, $id)
    {
        $request->validate([
            'head_id' => 'required|exists:users,id',
        ]);

        $department = Department::findOrFail($id);
        $department->head_id = $request->input('head_id');
        $department->save();
    }

    /**
     * Store a newly created department in storage.
     */
    public function store(Request $request)
    {
        $validated = $request->validate([
            'name'    => 'required|string|max:255|unique:departments,name',
            'head_id' => 'nullable|exists:users,id',
        ]);

        $department = Department::Create([
            'name' => $request->name,
            'head_id' => $request->head_id
        ]);
    }

     public function destroy($id)
    {
        $department = Department::find($id);
        $department->delete();
        return redirect()->back();
    }
    // delete function
}
