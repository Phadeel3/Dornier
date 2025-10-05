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
            $table->dropForeign(['request_id']);
            $table->dropColumn('request_id');
        });
        Schema::table('expense_requests', function (Blueprint $table) {
            $table->dropForeign(['request_id']);
            $table->dropColumn('request_id');
        });
        Schema::table('leave_requests', function (Blueprint $table) {
            $table->dropForeign(['request_id']);
            $table->dropColumn('request_id');
        });
        Schema::table('job_repair_requests', function (Blueprint $table) {
            $table->dropForeign(['request_id']);
            $table->dropColumn('request_id');
        });
        Schema::table('transfer_requests', function (Blueprint $table) {
            $table->dropForeign(['request_id']);
            $table->dropColumn('request_id');
        });
        Schema::table('staff_requisitions', function (Blueprint $table) {
            $table->dropForeign(['request_id']);
            $table->dropColumn('request_id');
        });
        Schema::table('vehicle_pass_requests', function (Blueprint $table) {
            $table->dropForeign(['request_id']);
            $table->dropColumn('request_id');
        });
        Schema::table('exit_clearance_requests', function (Blueprint $table) {
            $table->dropForeign(['request_id']);
            $table->dropColumn('request_id');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('travel_requests', function (Blueprint $table) {
            $table->foreignId('request_id')->constrained()->cascadeOnDelete();
        });
        Schema::table('expense_requests', function (Blueprint $table) {
            $table->foreignId('request_id')->constrained()->cascadeOnDelete();
        });
        Schema::table('leave_requests', function (Blueprint $table) {
            $table->foreignId('request_id')->constrained()->cascadeOnDelete();
        });
        Schema::table('job_repair_requests', function (Blueprint $table) {
            $table->foreignId('request_id')->constrained()->cascadeOnDelete();
        });
        Schema::table('transfer_requests', function (Blueprint $table) {
            $table->foreignId('request_id')->constrained()->cascadeOnDelete();
        });
        Schema::table('staff_requisitions', function (Blueprint $table) {
            $table->foreignId('request_id')->constrained()->cascadeOnDelete();
        });
        Schema::table('vehicle_pass_requests', function (Blueprint $table) {
            $table->foreignId('request_id')->constrained()->cascadeOnDelete();
        });
        Schema::table('exit_clearance_requests', function (Blueprint $table) {
            $table->foreignId('request_id')->constrained()->cascadeOnDelete();
        });
    }
};
