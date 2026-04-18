<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\ContactController;

Route::post('/contact', [ContactController::class, 'store'])
    ->middleware(['throttle:contact']);

Route::get('/messages', [ContactController::class, 'index']);
