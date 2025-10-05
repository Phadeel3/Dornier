<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Stations extends Model
{
    protected $fillable = [
        'name',
        'description',
        'manager_id',
        'parent_station_id',
    ];

    protected $appends = ['resolved_manager'];

    public function manager()
    {
        return $this->belongsTo(User::class, 'manager_id');
    }

    public function parent()
    {
        return $this->belongsTo(Stations::class, 'parent_station_id');
    }

    public function subStations()
    {
        return $this->hasMany(Stations::class, 'parent_station_id');
    }

    /**
     * Always return a manager for this station.
     * If no manager is directly assigned, check the parent station.
     */
    public function getResolvedManagerAttribute()
    {
        // 1) Prefer loaded relation if available (no extra queries)
        if ($this->relationLoaded('manager') && $this->manager) {
            return $this->manager;
        }

        if ($this->relationLoaded('parent') && $this->parent) {
            return $this->parent->resolved_manager; // recursive (parent also has accessor)
        }

        // 2) Fallback to checking IDs and loading if necessary
        if ($this->manager_id) {
            return $this->manager()->first();
        }

        if ($this->parent_station_id) {
            $parent = $this->parent()->first();

            return $parent ? $parent->resolved_manager : null;
        }

        return null;
    }
}
