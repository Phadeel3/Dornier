<?php

namespace App\Models;

// use Illuminate\Contracts\Auth\MustVerifyEmail;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Foundation\Auth\User as Authenticatable;
use Illuminate\Notifications\Notifiable;
use Spatie\Permission\Traits\HasRoles;
use Illuminate\Database\Eloquent\SoftDeletes;
use App\Models\UserSignature;

class User extends Authenticatable
{
    /** @use HasFactory<\Database\Factories\UserFactory> */
    use HasFactory, Notifiable,  HasRoles, SoftDeletes;

    /**
     * The attributes that are mass assignable.
     *
     * @var list<string>
     */
    protected $fillable = [
        'name',
        'email',
        'employee_code',
        'department_id',
        'station_id',
        'sub_unit_id',
        'password',
    ];

    /**
     * The attributes that should be hidden for serialization.
     *
     * @var list<string>
     */
    protected $hidden = [
        'password',
        'remember_token',
    ];

    protected $appends = ['is_hod'];

    /**
     * Get the attributes that should be cast.
     *
     * @return array<string, string>
     */
    protected function casts(): array
    {
        return [
            'email_verified_at' => 'datetime',
            'password' => 'hashed',
        ];
    }

    public function department()
    {
        return $this->belongsTo(Department::class);
    }

    public function subUnit()
    {
        return $this->belongsTo(SubUnit::class);
    }

    public function companyRoles()
    {
        return $this->hasMany(CompanyRole::class);
    }

    public function station()
    {
        return $this->belongsTo(Stations::class);
    }

    public function getIsHodAttribute()
    {
        return $this->department && $this->department->head_id === $this->id;
    }

    public function getIsSubUnitHeadAttribute()
    {
        return $this->subUnit && $this->subUnit->head_id === $this->id;
    }
    
    public function signature()
{
    return $this->hasOne(UserSignature::class);
}

public function hasSignatureUploadPermission()
{
    // Define which company role slugs can upload signatures
    $allowedRoles = [
        // 'audit-head', 
        'audit',
        'executive-director',
        'managing-director',
        'financial-controller',
        'chief-accountant'
    ];
    
    return $this->companyRoles()
        ->whereIn('slug', $allowedRoles)
        ->exists();
}

}
