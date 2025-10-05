<?php

namespace App\Http\Controllers;

use App\Models\Request as ModelsRequest;
use App\Models\TravelRequest;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\DB;
use App\Events\RequestSubmitted;
use App\Models\ApprovalStep;
use App\Notifications\ApprovalStepAssigned;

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

        $travelRequest = TravelRequest::create([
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

    /**
     * Update an existing request (handles both edit and resubmission).
     */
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

        $parentRequest = ModelsRequest::findOrFail($id);

        DB::transaction(function () use ($request, $parentRequest) {
            $childRequest = $parentRequest->requestable;

            // ✅ Update travel details
            $childRequest->update([
                'destination' => $request->destination,
                'purpose' => $request->purpose,
                'departure_date' => $request->departure_date,
                'return_date' => $request->return_date,
                'daily_expenses' => $request->daily_expenses,
                'estimated_cost' => $request->estimated_cost,
                'mode_of_transport' => $request->mode_of_transport,
            ]);

            // ✅ Update parent request
            $data = [
                'status' => $request->status,
                'priority' => $request->priority,
            ];

            if ($request->status === 'submitted') {
                $data['submitted_at'] = now();
            }

            $parentRequest->update($data);

            // 🧠 Main fix: Prevent workflow recreation on resubmission
            if ($request->status === 'submitted') {
                // Check if request already has approval steps
                $existingSteps = $parentRequest->approvalSteps()->count();

                if ($existingSteps === 0) {
                    // First submission — start new workflow
                    RequestSubmitted::dispatch($parentRequest);
                } else {
                    // Resubmission after review — resume existing step
                    $reviewStep = $parentRequest->approvalSteps()
                        ->where('status', 'review')
                        ->orderBy('step_order')
                        ->first();

                    if ($reviewStep) {
                        $reviewStep->update(['status' => 'pending']);
                        $parentRequest->update(['status' => 'pending approval']);

                        if ($reviewStep->approver) {
                            $reviewStep->approver->notify(new ApprovalStepAssigned($reviewStep));
                        }
                    }
                }
            }
        });
    }
}
