<?php

namespace App\Http\Controllers;

use App\Models\Car;
use App\Models\Booking;
use Illuminate\Http\Request;
use Carbon\Carbon;

class BookingController extends Controller
{
    public function store(Request $request, Car $car)
    {
        $request->validate([
            'name' => 'required|string|max:255',
            'nid' => 'required|string|size:17',  // NID 17 chars
            'address' => 'required|string',
            'date' => 'required|date|after_or_equal:today|in:' . implode(',', $car->active_days),
        ]);

        Booking::create($request->merge(['car_id' => $car->id, 'date' => Carbon::parse($request->date)->format('Y-m-d')]));
        return response()->json(['message' => 'Booked successfully']);
    }

    public function index()
    {
        return Booking::with('car')->orderBy('booked_at', 'desc')->get();
    }
}
