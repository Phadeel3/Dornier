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
        Schema::table('travel_requests', function (Blueprint $table) {
            $table->string('destination')->nullable()->change();
            $table->string('mode_of_transport')->nullable()->change();
            $table->date('departure_date')->nullable()->change();
            $table->date('return_date')->nullable()->change();
        });

        Schema::table('leave_requests', function (Blueprint $table) {
            $table->year('current_year')->nullable()->change();
            $table->integer('leave_entitlement')->nullable()->change();
            $table->integer('leave_taken')->nullable()->change();
            $table->integer('leave_requested')->nullable()->change();
            $table->integer('leave_balance')->nullable()->change();
            $table->date('departure_date')->nullable()->change();
            $table->date('resumption_date')->nullable()->change();
        });

        Schema::table('expense_requests', function (Blueprint $table) {
            $table->string('expense_type')->nullable()->change();
            $table->string('description')->nullable()->change();
            $table->decimal('amount', 12, 2)->nullable()->change();
        });

        Schema::table('job_repair_requests', function (Blueprint $table) {
            $table->string('equipment')->nullable()->change();
            $table->string('fault_description')->nullable()->change();
            $table->date('reported_at')->nullable()->change();
        });

        Schema::table('transfer_requests', function (Blueprint $table) {
            $table->foreignId('staff_id')->nullable()->change();
            $table->foreignId('from_department_id')->nullable()->change();
            $table->foreignId('to_department_id')->nullable()->change();
            $table->date('effective_date')->nullable()->change();
        });

        Schema::table('staff_requisitions', function (Blueprint $table) {
            $table->string('position')->nullable()->change();
            $table->integer('number_required')->nullable()->change();
            $table->string('employment_type')->nullable()->change();
        });

        Schema::table('vehicle_pass_requests', function (Blueprint $table) {
            $table->string('vehicle_make')->nullable()->change();
            $table->string('vehicle_model')->nullable()->change();
            $table->string('plate_number')->nullable()->change();
            $table->string('driver_name')->nullable()->change();
            $table->string('purpose')->nullable()->change();
            $table->date('valid_from')->nullable()->change();
            $table->date('valid_to')->nullable()->change();
        });

        Schema::table('exit_clearance_requests', function (Blueprint $table) {
            $table->foreignId('employee_id')->nullable()->change();
            $table->date('exit_date')->nullable()->change();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('travel_requests', function (Blueprint $table) {
            //
        });
    }
};
