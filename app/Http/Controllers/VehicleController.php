<?php

namespace App\Http\Controllers;

use App\Models\Vehicle;
use Illuminate\Http\Request;

class VehicleController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
       return Vehicle::orderBy('id', 'desc')->get();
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
        $request->validate([
            'plate_number' => 'required|unique:vehicles',
            'name' => 'required',
            'capacity' => 'required|integer',
            'status' => 'required',
        ]);

        $vehicle = Vehicle::create([
            'plate_number' => $request->plate_number,
            'name' => $request->name,
            'capacity' => $request->capacity,
            'status' => $request->status
        ]);

        return response()->json([
            'message' => 'Vehicle created',
            'data' => $vehicle
        ]);
       
    }

    /**
     * Display the specified resource.
     */
    public function show(string $id)
    {
        return Vehicle::findOrFail($id);
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(Vehicle $vehicle)
    {
        //
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, string $id)
    {
        $vehicle = Vehicle::findOrFail($id);

        $vehicle->update([
            'plate_number' => $request->plate_number,
            'name' => $request->name,
            'capacity' => $request->capacity,
            'status' => $request->status
        ]);

        return response()->json([
            'message' => 'Vehicle updated'
        ]);
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(string $id)
    {
        Vehicle::destroy($id);

        return response()->json([
            'message' => 'Vehicle deleted'
        ]);
    }
}
