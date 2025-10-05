<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;

class Request extends Model
{
    use SoftDeletes;
    protected $fillable = [
        'reference_code',
        'user_id',
        'author_id',
        'type',
        'status',
        'requestable_type',
        'requestable_id',
        'priority',
        'submitted_at'
    ];

    public function user()
    {
        return $this->belongsTo(User::class);
    }

    public function requestable()
    {
        return $this->morphTo();
    }

    public function approvalSteps()
    {
        return $this->hasMany(ApprovalStep::class)->orderBy('step_order');
    }

    protected static function booted()
    {
        static::creating(function ($request) {
            $year = now()->year;
            $shortYear = substr($year, -2);

            $prefix = match ($request->requestable_type) {
                \App\Models\TravelRequest::class => 'TR',
                \App\Models\ExpenseRequest::class => 'EX',
                default => 'RQ',
            };

            $last = self::whereYear('created_at', $year)
                ->where('requestable_type', $request->requestable_type)
                ->orderByDesc('id')
                ->first();

            if ($last && preg_match('/^' . preg_quote($prefix, '/') . '(\d+)-\d{2}$/', $last->reference_code, $matches)) {
                $nextNumber = intval($matches[1]) + 1;
            } else {
                $nextNumber = 1;
            }

            do {
                $candidate = sprintf('%s%05d-%s', $prefix, $nextNumber, $shortYear);
                $exists = self::where('reference_code', $candidate)->exists();
                if ($exists) {
                    $nextNumber++;
                }
            } while ($exists);

            $request->reference_code = $candidate;
        });
    }
}
