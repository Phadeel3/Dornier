<?php

namespace App\Http\Controllers;

use App\Models\Department;
use App\Models\SubUnit;
use Illuminate\Http\Request;
use Inertia\Inertia;

class SubUnitController extends Controller
{
    public function index(Request $request, Department $department)
    {
        $subUnits = SubUnit::with(['department', 'head', 'members'])
            ->where('department_id', $department->id)
            ->get();

        return Inertia::render('departments/SubUnits', [
            'subUnits' => $subUnits,
            'department' => $department,

        ]);
    }

    public function store(Request $request)
    {
        $data = $request->validate([
            'name' => 'required|string|max:255',
            'department_id' => 'required|exists:departments,id',
        ]);

        SubUnit::create($data);

        // return redirect()->route('sub-units.index')
        //     ->with('success', 'Sub unit created successfully.');
    }

    public function show(SubUnit $subUnit)
    {
        return Inertia::render('SubUnits/Show', [
            'subUnit' => $subUnit->load('department'),
        ]);
    }

    public function destroy(SubUnit $subUnit)
    {
        $subUnit->delete();

    }

    public function updateHead(Request $request, SubUnit $subUnit)
    {
        $data = $request->validate([
            'head_id' => 'required|exists:users,id',
        ]);

        $subUnit->update([
            'head_id' => $data['head_id'],
        ]);
    }
}
