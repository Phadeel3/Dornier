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
        Schema::table('sub_units', function (Blueprint $table) {
            $table->foreignId('head_id')
                ->nullable()
                ->after('department_id')
                ->constrained('users')
                ->nullOnDelete();
        });

        Schema::table('stations', function (Blueprint $table) {
            $table->foreignId('manager_id')
                ->nullable()
                ->after('description')
                ->constrained('users')
                ->nullOnDelete();
            $table->foreignId('parent_station_id')
                ->nullable()
                ->after('manager_id')
                ->constrained('stations')
                ->nullOnDelete();
            $table->boolean('is_head_office')->default(false);
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('sub_units', function (Blueprint $table) {
            $table->dropForeign(['head_id']); // drop FK constraint
            $table->dropColumn('head_id');    // drop the column
        });

        Schema::table('stations', function (Blueprint $table) {
            $table->dropForeign(['manager_id']); // drop FK constraint
            $table->dropColumn('manager_id');    // drop the column
            $table->dropForeign(['parent_station_id']);
            $table->dropColumn('parent_station_id');
        });
    }
};
