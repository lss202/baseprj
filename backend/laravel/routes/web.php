<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\BasecodeController;

/*
|--------------------------------------------------------------------------
| Web Routes
|--------------------------------------------------------------------------
*/

Route::get('/hello', [BasecodeController::class, 'hello']);
Route::get('/', [BasecodeController::class, 'index']);
Route::get('/session', [BasecodeController::class, 'session']);
Route::get('/users', [BasecodeController::class, 'getUsers']);
Route::post('/users', [BasecodeController::class, 'createUser']);

