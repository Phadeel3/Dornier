<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class UserSignature extends Model
{
    protected $fillable = [
        'user_id',
        'signature_path',
        'original_filename',
        'uploaded_at'
    ];

    protected $casts = [
        'uploaded_at' => 'datetime'
    ];

    public function user()
    {
        return $this->belongsTo(User::class);
    }

    public function getSignatureUrlAttribute()
    {
        return asset('storage/signatures/' . $this->signature_path);
    }
}