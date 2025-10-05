<?php

namespace App\Http\Controllers;

use App\Models\ApprovalStep;
use App\Models\Request as ModelsRequest;
use App\Notifications\ApprovalStepAssigned;
use Auth;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Inertia\Inertia;

class RequestController extends Controller
{
    public function index(Request $request)
    {
        $user = auth()->user();
        $scope = $request->get('scope', 'own');
        $query = ModelsRequest::with([
            'user.department',
            'user.subUnit',
            'user.station',
            'requestable',
            'approvalSteps.approver',
        ])->orderBy('created_at', 'desc');

        if ($scope === 'approvals') {
            $query->whereHas('approvalSteps', function ($q) use ($user) {
                $q->where('approver_id', $user->id);
            });
        } elseif ($user->is_hod) {
            if ($scope === 'department') {
                $query->where(function ($q) use ($user) {
                    $q->whereHas('user', function ($sub) use ($user) {
                        $sub->where('department_id', $user->department_id);
                    })
                        ->orWhereHas('approvalSteps', function ($sub) use ($user) {
                            $sub->where('approver_id', $user->id);
                        });
                });
            } else {
                $query->where('user_id', $user->id);
            }
        } else {
            $query->where('user_id', $user->id);
        }

        $requests = $query->paginate(20);

        return Inertia::render('requests/Index', [
            'requests' => $requests,
            'scope' => $scope,
        ]);
    }

    public function show($id)
    {
        $requestDetail = ModelsRequest::with([
            'user.department',
            'user.subUnit',
            'user.station',
            'requestable',
            'approvalSteps.approver',
        ])->findOrFail($id);

        return response()->json($requestDetail);
    }

    public function handleDecision(Request $request, ModelsRequest $requestModel)
    {
        $validated = $request->validate([
            'status' => ['required', 'in:approved,rejected,review'],
            'remarks' => ['nullable', 'string', 'max:500'],
        ]);

        DB::transaction(function () use ($requestModel, $validated) {
            $currentStep = ApprovalStep::where('request_id', $requestModel->id)
                ->where('status', 'pending')
                ->orderBy('step_order')
                ->first();

            if (! $currentStep) {
                throw new \Exception('No pending approval step found.');
            }

            $currentStep->update([
                'status' => $validated['status'],
                'approved_by' => Auth::id(),
                'approved_at' => now(),
                'remarks' => $validated['remarks'] ?? null,
            ]);

            if ($validated['status'] === 'approved') {
                $nextStep = $requestModel->approvalSteps()
                    ->where('step_order', '>', $currentStep->step_order)
                    ->orderBy('step_order')
                    ->first();

                if ($nextStep) {
                    $nextStep->update(['status' => 'pending']);
                    if ($nextStep->approver) {
                        $nextStep->approver->notify(new ApprovalStepAssigned($nextStep));
                    }
                    $requestModel->update(['status' => 'pending approval']);
                } else {
                    $requestModel->update(['status' => 'approved']);
                }

            } elseif ($validated['status'] === 'review') {
                // Mark step as review
                $currentStep->update([
                    'status' => 'review',
                    'approved_by' => Auth::id(),
                    'approved_at' => now(),
                    'remarks' => $validated['remarks'] ?? null,
                ]);

                // Update request status to draft
                $requestModel->update(['status' => 'draft']);

            } else { // rejected
                $currentStep->update([
                    'status' => 'rejected',
                    'approved_by' => Auth::id(),
                    'approved_at' => now(),
                    'remarks' => $validated['remarks'] ?? null,
                ]);

                $requestModel->update(['status' => 'rejected']);
            }
        });

        return redirect()->back()->with('success', 'Approval step updated successfully.');
    }

    /**
     * Resubmit a request that was sent for review.
     * This resumes the workflow from the same step instead of restarting it.
     */
    public function resubmit(Request $request, ModelsRequest $requestModel)
    {
        // Only allow resubmission if request is in draft (reviewed)
        if ($requestModel->status !== 'draft') {
            abort(400, 'This request cannot be resubmitted.');
        }

        DB::transaction(function () use ($requestModel) {
            // Find the most recent review step
            $reviewStep = $requestModel->approvalSteps()
                ->where('status', 'review')
                ->orderByDesc('step_order')
                ->first();

            if ($reviewStep) {
                // Reactivate this step
                $reviewStep->update(['status' => 'pending']);

                // Notify same approver again
                if ($reviewStep->approver) {
                    $reviewStep->approver->notify(new ApprovalStepAssigned($reviewStep));
                }

                // Update request status
                $requestModel->update(['status' => 'pending approval']);
            }
        });

        return redirect()->back()->with('success', 'Request resubmitted successfully.');
    }

    public function destroy($id)
    {
        $request = ModelsRequest::find($id);
        if ($request->requestable) {
            $request->requestable()->delete();
        }
        $request->delete();
    }
}
