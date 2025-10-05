<?php

namespace App\Http\Controllers;

use App\Models\Stations;
use App\Models\User;
use Illuminate\Http\Request;
use Inertia\Inertia;

class StationsController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        $stations = Stations::with(['manager', 'parent.manager'])
            ->withCount('subStations') // optional: show how many child stations
            ->get();

        $users = User::all();

        return Inertia::render('Stations/Index', [
            'stations' => $stations,
            'users' => $users,
        ]);
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create()
    {
        //
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        $data = $request->validate([
            'name' => 'required|string|max:255',
            'description' => 'nullable|string',
            'manager_id' => 'nullable|exists:users,id',
            'parent_station_id' => 'nullable|exists:stations,id',
        ]);

        $station = Stations::updateOrCreate(
    ['name' => $data['name']], 
    $data                        
);
    }

    /**
     * Display the specified resource.
     */
    public function show(Stations $stations)
    {
        //
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(Stations $stations)
    {
        //
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, Stations $stations)
    {
        //
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(Stations $stations)
    {
        //
    }
}
