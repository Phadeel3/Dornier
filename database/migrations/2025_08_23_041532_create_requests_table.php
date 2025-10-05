<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('requests', function (Blueprint $table) {
            $table->id();
            $table->foreignId('user_id')->constrained()->cascadeOnDelete();
            $table->string('type');
            $table->string('status')->default('pending');
            $table->morphs('requestable'); // requestable_id + requestable_type
            $table->timestamps();
        });

        Schema::create('leave_requests', function (Blueprint $table) {
            $table->id();
            $table->foreignId('request_id')->constrained()->cascadeOnDelete(); // parent request
            $table->year('current_year');
            $table->integer('leave_entitlement');
            $table->integer('leave_taken');
            $table->integer('leave_requested');
            $table->integer('leave_balance');
            $table->date('departure_date');
            $table->date('resumption_date');
            $table->boolean('allowance_requested')->default(false);
            $table->text('leave_address')->nullable();
            $table->timestamps();
        });

        Schema::create('travel_requests', function (Blueprint $table) {
            $table->id();
            $table->foreignId('request_id')->constrained()->cascadeOnDelete();
            $table->string('destination');
            $table->string('mode_of_transport');
            $table->date('departure_date');
            $table->date('return_date');
            $table->json('daily_expenses')->nullable();
            $table->string('purpose')->nullable();
            $table->decimal('estimated_cost', 12, 2)->nullable();
            $table->timestamps();
        });

        Schema::create('expense_requests', function (Blueprint $table) {
            $table->id();
            $table->foreignId('request_id')->constrained()->cascadeOnDelete();
            $table->string('expense_type');
            $table->string('description');
            $table->decimal('amount', 12, 2);
            $table->date('needed_by')->nullable();
            $table->timestamps();
        });

        Schema::create('job_repair_requests', function (Blueprint $table) {
            $table->id();
            $table->foreignId('request_id')->constrained()->cascadeOnDelete();
            $table->string('equipment');
            $table->string('fault_description');
            $table->date('reported_at');
            $table->string('location')->nullable();
            $table->timestamps();
        });
        Schema::create('transfer_requests', function (Blueprint $table) {
            $table->id();
            $table->foreignId('request_id')->constrained()->cascadeOnDelete();
            $table->foreignId('staff_id')->constrained('users');
            $table->foreignId('from_department_id')->constrained('departments');
            $table->foreignId('to_department_id')->constrained('departments');
            $table->date('effective_date');
            $table->string('reason')->nullable();
            $table->timestamps();
        });
        Schema::create('staff_requisitions', function (Blueprint $table) {
            $table->id();
            $table->foreignId('request_id')->constrained()->cascadeOnDelete();
            $table->string('position');
            $table->integer('number_required');
            $table->string('employment_type'); // permanent, contract, temp
            $table->date('needed_by')->nullable();
            $table->text('justification')->nullable();
            $table->timestamps();
        });

        Schema::create('vehicle_pass_requests', function (Blueprint $table) {
            $table->id();
            $table->foreignId('request_id')->constrained()->cascadeOnDelete();
            $table->string('vehicle_make');
            $table->string('vehicle_model');
            $table->string('plate_number');
            $table->string('driver_name');
            $table->string('purpose');
            $table->date('valid_from');
            $table->date('valid_to');
            $table->timestamps();
        });

        Schema::create('exit_clearance_requests', function (Blueprint $table) {
            $table->id();
            $table->foreignId('request_id')->constrained()->cascadeOnDelete();
            $table->foreignId('employee_id')->constrained('users');
            $table->date('exit_date');
            $table->boolean('equipment_returned')->default(false);
            $table->boolean('id_card_returned')->default(false);
            $table->boolean('final_settlement_done')->default(false);
            $table->text('remarks')->nullable();
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('leave_requests');
        Schema::dropIfExists('travel_requests');
        Schema::dropIfExists('expense_requests');
        Schema::dropIfExists('job_repair_requests');
        Schema::dropIfExists('transfer_requests');
        Schema::dropIfExists('staff_requisitions');
        Schema::dropIfExists('vehicle_pass_requests');
        Schema::dropIfExists('exit_clearance_requests');
        Schema::dropIfExists('requests');
    }
};
