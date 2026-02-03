<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Factories\HasFactory;

class Resident extends Model
{
    use HasFactory;

    protected $fillable = [
        'first_name',
        'middle_name',
        'last_name',
        'suffix',
        'sex',
        'religion',
        'birthdate',
        'civil_status',
        'employment_status',
        'occupation',
        'monthly_salary',
        'email',
        'permanent_address',
        'present_address',
        'contact_number',
        'image',
    ];

    public function transactions()
    {
        return $this->hasMany(Transaction::class);
    }
}
