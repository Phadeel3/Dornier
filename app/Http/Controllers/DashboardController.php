<?php

namespace App\Http\Controllers;

use App\Models\Request as ModelsRequest;
use Illuminate\Http\Request;
use Inertia\Inertia;

class DashboardController extends Controller
{
    public function index(Request $request)
    {
        $user = auth()->user();
        $search = $request->input('search');
        $scope = $request->get('scope', 'own'); // default scope is "own"

        $baseQuery = ModelsRequest::query()
            ->with([
                'user.department',
                'user.subUnit',
                'user.station',
                'requestable',
                'approvalSteps.approver',
            ])
            ->orderBy('created_at', 'desc');

        // Apply search (if any) to the base query
        if ($search) {
            $baseQuery->where(function ($q) use ($search) {
                $q->where('reference_code', 'like', "%{$search}%")
                    ->orWhere('status', 'like', "%{$search}%")
                    ->orWhereHas('user', function ($u) use ($search) {
                        $u->where('name', 'like', "%{$search}%")
                            ->orWhere('email', 'like', "%{$search}%");
                    });
            });
        }

        // Clone the base and apply scope-specific filters
        $filteredQuery = clone $baseQuery;

        if ($scope === 'incoming') {
            // Incoming requests - requests that need this user's approval
            $filteredQuery->whereHas('approvalSteps', function ($q) use ($user) {
                $q->where('approver_id', $user->id)
                    ->where('status', 'pending');
            });
        } elseif ($scope === 'approved') {
            // Approved requests - requests this user has approved
            $filteredQuery->whereHas('approvalSteps', function ($q) use ($user) {
                $q->where('approved_by', $user->id)
                    ->where('status', 'approved');
            });
        } elseif ($scope === 'approvals') {
            // All requests where this user is an approver (existing functionality)
            $filteredQuery->whereHas('approvalSteps', function ($q) use ($user) {
                $q->where('approver_id', $user->id);
            });
        } elseif ($user->is_hod) {
            if ($scope === 'department') {
                // Department requests PLUS requests requiring this user's approval
                $filteredQuery->where(function ($q) use ($user) {
                    $q->whereHas('user', function ($sub) use ($user) {
                        $sub->where('department_id', $user->department_id);
                    })
                        ->orWhereHas('approvalSteps', function ($sub) use ($user) {
                            $sub->where('approver_id', $user->id);
                        });
                });
            } else {
                // HOD's own requests
                $filteredQuery->where('user_id', $user->id);
            }
        } else {
            // Normal users => only their own requests
            $filteredQuery->where('user_id', $user->id);
        }

        // Calculate stats based on current scope
        // $stats = $this->calculateStats($user, $scope, $filteredQuery);
        $stats = [
            ['label' => 'All Requests', 'value' => (clone $baseQuery)->count()],
            ['label' => 'Approved Requests', 'value' => (clone $baseQuery)->where('status', 'approved')->count()],
            ['label' => 'Pending Requests', 'value' => (clone $baseQuery)->where('status', 'pending approval')->count()],
            ['label' => 'Denied Requests', 'value' => (clone $baseQuery)->where('status', 'rejected')->count()],
        ];

        $requests = $filteredQuery->paginate(10)->withQueryString();

        return Inertia::render('dashboard', [
            'requests' => $requests,
            'stats' => $stats,
            'scope' => $scope,
        ]);
    }

    private function calculateStats($user, $scope, $filteredQuery)
    {
        if ($scope === 'incoming') {
            // Stats for incoming requests
            return [
                ['label' => 'Pending Approval', 'value' => (clone $filteredQuery)->count()],
                ['label' => 'High Priority', 'value' => (clone $filteredQuery)->where('priority', 'High')->count()],
                ['label' => 'Medium Priority', 'value' => (clone $filteredQuery)->where('priority', 'Medium')->count()],
                ['label' => 'Low Priority', 'value' => (clone $filteredQuery)->where('priority', 'Low')->count()],
            ];
        } elseif ($scope === 'approved') {
            // Stats for approved requests
            return [
                ['label' => 'Total Approved by Me', 'value' => (clone $filteredQuery)->count()],
                ['label' => 'This Month', 'value' => (clone $filteredQuery)->whereMonth('created_at', now()->month)->count()],
                ['label' => 'This Week', 'value' => (clone $filteredQuery)->whereBetween('created_at', [now()->startOfWeek(), now()->endOfWeek()])->count()],
                ['label' => 'Today', 'value' => (clone $filteredQuery)->whereDate('created_at', today())->count()],
            ];
        } else {
            // Default stats for other scopes
            return [
                ['label' => 'All Requests', 'value' => (clone $filteredQuery)->count()],
                ['label' => 'Approved Requests', 'value' => (clone $filteredQuery)->where('status', 'approved')->count()],
                ['label' => 'Pending Requests', 'value' => (clone $filteredQuery)->where('status', 'pending approval')->count()],
                ['label' => 'Denied Requests', 'value' => (clone $filteredQuery)->where('status', 'rejected')->count()],
            ];
        }
    }
}
