<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class ApprovalStep extends Model
{
    use HasFactory;

    protected $fillable = [
        'request_id',
        'step_order',
        'step_name',
        'approver_role',
        'approver_type',
        'approver_id',
        'status',
        'approved_by',
        'approved_at',
        'remarks',
    ];

    protected $casts = [
        'approved_at' => 'datetime',
    ];

    public function request()
    {
        return $this->belongsTo(Request::class);
    }

    // The approver (if tied to a specific user)
    public function approver()
    {
        return $this->belongsTo(User::class, 'approver_id');
    }

    // The department approver (if approver_type = department)
    public function approverDepartment()
    {
        return $this->belongsTo(Department::class, 'approver_id');
    }

    // The actual user who approved this step
    public function approvedBy()
    {
        return $this->belongsTo(User::class, 'approved_by');
    }
}
