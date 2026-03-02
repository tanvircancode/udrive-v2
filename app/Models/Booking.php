<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Booking extends Model
{
    //
    protected $fillable = ['car_id', 'name', 'nid', 'address', 'date', 'booked_at'];
    public function car()
    {
        return $this->belongsTo(Car::class);
    }
}
