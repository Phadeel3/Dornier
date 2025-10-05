<?php

namespace App\Http\Controllers;

use App\Models\Request as ModelsRequest;
use App\Models\TravelRequest;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use App\Events\RequestSubmitted;

class TravelRequestsController extends Controller
{
    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        $request->validate([
            'status' => 'in:draft,submitted',
            'destination' => 'required_if:status,submitted|nullable|string|max:255',
            'purpose' => 'required_if:status,submitted|nullable|string|max:500',
            'departure_date' => 'required_if:status,submitted|nullable|date',
            'return_date' => 'required_if:status,submitted|nullable|date',
            'daily_expenses' => 'required_if:status,submitted|nullable|array|min:1',
            'daily_expenses.*.transportation' => 'nullable|numeric|min:0',
            'daily_expenses.*.accommodation' => 'nullable|numeric|min:0',
            'daily_expenses.*.feeding' => 'nullable|numeric|min:0',
            'daily_expenses.*.local_transportation' => 'nullable|numeric|min:0',
            'estimated_cost' => 'required_if:status,submitted',
            'mode_of_transport' => 'required_if:status,submitted|nullable|array',
            'mode_of_transport.*' => 'string|in:Air,Road,Train',
            'priority' => 'required|in:High,Medium,Low',
        ]);

        $travelRequest = TravelRequest::Create([
            'destination' => $request->destination,
            'purpose' => $request->purpose,
            'departure_date' => $request->departure_date,
            'return_date' => $request->return_date,
            'daily_expenses' => $request->daily_expenses,
            'estimated_cost' => $request->estimated_cost,
            'mode_of_transport' => $request->mode_of_transport,
            'priority' => $request->priority,
        ]);

        $newRequest = $travelRequest->request()->create([
            'user_id' => Auth::id(),
            'type' => 'travel_request',
            'status' => $request->status,
            'priority' => $request->priority,
            'submitted_at' => $request->status === 'submitted' ? now() : null,
        ]);

        if ($newRequest->status === 'submitted') {
            RequestSubmitted::dispatch($newRequest);
        }
    }

    public function update(Request $request, $id)
    {
        $request->validate([
            'status' => 'in:draft,submitted',
            'destination' => 'required_if:status,submitted|nullable|string|max:255',
            'purpose' => 'required_if:status,submitted|nullable|string|max:500',
            'departure_date' => 'required_if:status,submitted|nullable|date',
            'return_date' => 'required_if:status,submitted|nullable|date',
            'daily_expenses' => 'required_if:status,submitted|nullable|array|min:1',
            'daily_expenses.*.transportation' => 'nullable|numeric|min:0',
            'daily_expenses.*.accommodation' => 'nullable|numeric|min:0',
            'daily_expenses.*.feeding' => 'nullable|numeric|min:0',
            'daily_expenses.*.local_transportation' => 'nullable|numeric|min:0',
            'estimated_cost' => 'required_if:status,submitted|nullable|numeric',
            'mode_of_transport' => 'required_if:status,submitted|nullable|array',
            'mode_of_transport.*' => 'string|in:Air,Road,Train',
        ]);

        // dd($id);

        $parentRequest = ModelsRequest::findOrFail($id);
        $childRequest = $parentRequest->requestable;
        $parentRequest->requestable->update([
            'destination' => $request->destination,
            'purpose' => $request->purpose,
            'departure_date' => $request->departure_date,
            'return_date' => $request->return_date,
            'daily_expenses' => $request->daily_expenses,
            'estimated_cost' => $request->estimated_cost,
            'mode_of_transport' => $request->mode_of_transport,
        ]);

        $childRequest->update([
            'destination' => $request->destination,
            'purpose' => $request->purpose,
            'departure_date' => $request->departure_date,
            'return_date' => $request->return_date,
            'daily_expenses' => $request->daily_expenses,
            'estimated_cost' => $request->estimated_cost,
            'mode_of_transport' => $request->mode_of_transport,
        ]);

        // ✅ Update the parent request
        $data = [
            'status'   => $request->status,
            'priority' => $request->priority,
        ];

        if ($request->status === 'submitted') {
            $data['submitted_at'] = now();
        }

        $parentRequest->update($data);

        if ($request->status === 'submitted') {
            RequestSubmitted::dispatch($parentRequest);
        }
    }
}
