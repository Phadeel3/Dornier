<?php

namespace App\Services;

use App\Models\ApprovalStep;
use App\Models\CompanyRole;
use App\Models\Delegation;
use App\Models\Department;
use App\Models\Request as ModelsRequest;
use Illuminate\Support\Facades\Config;
use Illuminate\Support\Facades\DB;

class WorkflowService
{
    /**
     * Start/assign workflow steps for a request based on the configured workflow.
     *
     * @param  string  $workflowKey  // e.g. "travel_request"
     */
    public function startWorkflow(string $workflowKey, ModelsRequest $requestModel): void
    {
        $workflow = Config::get("workflows.{$workflowKey}", []);

        if (empty($workflow)) {
            throw new \RuntimeException("Workflow [$workflowKey] not found.");
        }

        $requestModel->load([
            'user.subUnit.head',
            'user.department.head',
            'user.station.manager',
            'user.station.parent.manager',
        ]);

        DB::transaction(function () use ($workflow, $requestModel) {
            $stepsToCreate = [];

            foreach ($workflow as $step) {
                // Skip station manager step if user is from Head Office
                if (($step['approver_role'] ?? null) === 'manager'
                    && ($requestModel->user->station?->is_head_office ?? false)
                ) {
                    continue;
                }

                // Skip station manager step if user's station is Kaduna
                if (($step['approver_role'] ?? null) === 'manager'
                    && $this->isHeadOffice($requestModel->user->station)
                ) {
                    continue;
                }

                $resolved = $this->resolveApproverId($requestModel, $step);

                // Skip if no resolved approver
                if (!$resolved['approver_id']) {
                    continue;
                }

                $stepsToCreate[] = [
                    'request_id' => $requestModel->id,
                    'step_order' => $step['step_order'],
                    'step_name' => $step['step_name'],
                    'approver_id' => $resolved['approver_id'],
                    'approver_type' => $step['approver_type'],
                    'approver_role' => $step['approver_role'],
                    'delegated_by' => $resolved['delegated_by'],
                    'status' => 'pending',
                ];
            }

            // Set the first valid step to pending if there are steps to create
            if (!empty($stepsToCreate)) {
                $stepsToCreate[0]['status'] = 'pending';

                foreach ($stepsToCreate as $stepData) {
                    $approvalStep = ApprovalStep::create($stepData);

                    if ($stepData['status'] === 'pending' && $approver = $approvalStep->approver) {
                        $approver->notify(new \App\Notifications\ApprovalStepAssigned($approvalStep));
                    }
                }
            }
        });
    }

    /**
     * Check if the station is Kaduna
     */
    protected function isHeadOffice($station): bool
    {
        if (!$station) {
            return false;
        }

        // Check if station name contains "Kaduna" (case-insensitive)
       return (bool) $station->is_head_office;
    }

    /**
     * Resolve the approver user id for a config step.
     */
    protected function resolveApproverId(ModelsRequest $requestModel, array $step): ?array
    {
        $user = $requestModel->user;

        $type = $step['approver_type'] ?? null;
        $role = $step['approver_role'] ?? null;

        $approverId = null;
        $delegatedBy = null;

        if ($type === 'role') {
            switch ($role) {
                case 'sub_unit_head':
                    $approverId = $user->subUnit?->head?->id ?? null;
                    break;

                case 'department_head':
                    $approverId = $user->department?->head?->id ?? null;
                    break;

                case 'manager':
                case 'station_manager':
                    $approverId = $this->getEffectiveStationManagerId($user->station);
                    break;
            }
        }

        if ($type === 'company_role') {
            $companyRole = CompanyRole::where('slug', $role)->first();
            $approverId = $companyRole?->user_id;
        }

        if ($type === 'department_role') {
            $departmentMap = [
                'head_of_hr' => 'Admin & Human Resources',
                // 'audit_head' => 'Audit',
                'audit' => 'Audit',
                'head_office' => 'Head Office',
            ];

            $departmentName = $departmentMap[$role] ?? null;

            if ($departmentName) {
                $dept = Department::where('name', $departmentName)->first();
                $approverId = $dept?->head?->id ?? null;
            }
        }

        if ($type === 'user') {
            $approverId = $step['approver_id'] ?? null;
        }

        if ($approverId) {
            $delegateId = $this->checkDelegation($approverId);
            if ($delegateId) {
                $delegatedBy = $approverId;
                $approverId = $delegateId;
            }
        }

        return [
            'approver_id' => $approverId,
            'delegated_by' => $delegatedBy,
        ];
    }

    /**
     * Walk up the station parent chain until a manager_id is found.
     */
    protected function getEffectiveStationManagerId($station): ?int
    {
        return $station?->resolved_manager?->id;
    }

    protected function checkDelegation(int $approverId): ?int
    {
        $now = now();

        $delegation = Delegation::where('delegator_id', $approverId)
            ->where('active', 1)
            ->where(function ($q) use ($now) {
                $q->whereNull('starts_at')->orWhere('starts_at', '<=', $now);
            })
            ->where(function ($q) use ($now) {
                $q->whereNull('ends_at')->orWhere('ends_at', '>=', $now);
            })
            ->latest()
            ->first();

        return $delegation?->delegate_id;
    }
}