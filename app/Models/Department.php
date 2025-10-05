<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;

class Department extends Model
{
    use SoftDeletes;
    
    // add use soft delete

    protected $fillable = [
        'name',
        'head_id',
    ];

    protected $casts = [
        'deleted_at' => 'datetime',
    ];

    public function head()
    {
        return $this->belongsTo(User::class, 'head_id')->withTrashed();
    }

    
    public function members()
    {
        return $this->hasMany(User::class);
    }

    public function subUnit()
    {
        return $this->hasMany(SubUnit::class);
    }

    // Scopes
    public function scopeActive($query)
    {
        return $query->whereNull('deleted_at');
    }

    public function scopeTrashed($query)
    {
        return $query->whereNotNull('deleted_at');
    }
}