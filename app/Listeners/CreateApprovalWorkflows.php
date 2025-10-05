<?php

namespace App\Listeners;

use App\Events\RequestSubmitted;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Queue\InteractsWithQueue;
use App\Services\WorkflowService;

class CreateApprovalWorkflows
{
    protected WorkflowService $workflowService;
    /**
     * Create the event listener.
     */
    public function __construct(WorkflowService $workflowService)
    {
        $this->workflowService = $workflowService;
    }

    /**
     * Handle the event.
     */
    public function handle(RequestSubmitted $event): void
    {
        $request = $event->request;

        $this->workflowService->startWorkflow($request->type, $request);

        // Update the request status
        $request->update(['status' => 'pending approval']);
    }
}
