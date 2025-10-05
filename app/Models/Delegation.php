<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;

class Delegation extends Model
{
    use SoftDeletes;
    protected $fillable = [
        'delegator_id',
        'delegate_id',
        'starts_at',
        'ends_at',
        'active',
    ];

    protected $casts = [
        'starts_at' => 'datetime',
        'ends_at' => 'datetime',
        'active' => 'boolean',
    ];

    public function delegator()
    {
        return $this->belongsTo(User::class, 'delegator_id');
    }

    public function delegate()
    {
        return $this->belongsTo(User::class, 'delegate_id');
    }

    public function isActive(): bool
    {
        $now = now();
        return $this->active &&
            (!$this->starts_at || $this->starts_at <= $now) &&
            (!$this->ends_at || $this->ends_at >= $now);
    }
}
