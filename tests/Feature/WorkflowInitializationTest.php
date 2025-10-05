<?php

namespace Tests\Feature;

use Tests\TestCase;
use App\Models\User;
use App\Models\Request;
use Illuminate\Foundation\Testing\DatabaseTransactions;

class WorkflowTest extends TestCase
{
    use DatabaseTransactions; // optional if you want to roll back after each test

    /** @test */
    public function it_creates_workflow_steps_when_a_request_is_submitted()
    {
        // Arrange: create a user and a request
        $user = User::factory()->create();
        $request = Request::factory()->create([
            'type' => 'travel_request',
            'user_id' => $user->id,
        ]);

        // Act: fire the event
        event(new \App\Events\RequestSubmitted($request));

        // Assert: steps were created
        $this->assertDatabaseHas('approval_steps', [
            'request_id' => $request->id,
            'step_order' => 1,
            'approver_role' => 'sub_unit_head',
        ]);
    }
}
