<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Car extends Model
{
    //
    protected $fillable = ['name', 'image_url', 'active_days'];
    protected $casts = ['active_days' => 'array'];
    public function bookings()
    {
        return $this->hasMany(Booking::class);
    }
}
