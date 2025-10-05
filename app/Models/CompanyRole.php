<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class CompanyRole extends Model
{
    protected $fillable = ['role', 'slug', 'user_id'];

    public function user()
    {
        return $this->belongsTo(User::class);
    }
}
