<?php

use App\Http\Controllers\CarController;
use App\Http\Controllers\BookingController;
use Illuminate\Support\Facades\Route;

Route::apiResource('cars', CarController::class)->only(['index', 'show']);
Route::post('cars/{car}/book', [BookingController::class, 'store']);
Route::get('bookings', [BookingController::class, 'index']);  // Dashboard
