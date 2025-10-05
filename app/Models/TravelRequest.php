<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class TravelRequest extends Model
{
    protected $fillable = [
        'destination',
        'mode_of_transport',
        'departure_date',
        'return_date',
        'daily_expenses',
        'purpose',
        'estimated_cost',
    ];

    protected $casts = [
        'daily_expenses' => 'array',
        'mode_of_transport' => 'array',
        'departure_date' => 'date',
        'return_date' => 'date',
    ];

    public function request()
    {
        return $this->morphOne(Request::class, 'requestable');
    }
}
