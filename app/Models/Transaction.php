<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Factories\HasFactory;

class Transaction extends Model
{
    use HasFactory;

    protected $fillable = [
        'resident_id',
        'certificate_id',
        'purpose',
        'quantity',
        'certificate_name',
    ];

    public function resident()
    {
        return $this->belongsTo(Resident::class);
    }
}
