<?php

use Illuminate\Support\Facades\Route;
use Laravel\Fortify\Features;

Route::inertia('/', 'welcome', [
    'canRegister' => Features::enabled(Features::registration()),
])->name('home');

Route::middleware(['auth', 'verified'])->group(function () {
    Route::post('/companies/{company}/switch', \App\Http\Controllers\CompanySwitchController::class)->name('companies.switch');

    Route::inertia('dashboard', 'dashboard')->name('dashboard');

    // Daily Tasks
    Route::get('daily-tasks', [\App\Http\Controllers\TaskController::class, 'index'])->name('daily-tasks.index');
    Route::post('daily-tasks', [\App\Http\Controllers\TaskController::class, 'store'])->name('daily-tasks.store');
    Route::put('daily-tasks/{task}', [\App\Http\Controllers\TaskController::class, 'update'])->name('daily-tasks.update');
    Route::delete('daily-tasks/{task}', [\App\Http\Controllers\TaskController::class, 'destroy'])->name('daily-tasks.destroy');
    // Meetings
    Route::get('meetings', [\App\Http\Controllers\MeetingController::class, 'index'])->name('meetings.index');
    Route::post('meetings', [\App\Http\Controllers\MeetingController::class, 'store'])->name('meetings.store');
    Route::put('meetings/{meeting}', [\App\Http\Controllers\MeetingController::class, 'update'])->name('meetings.update');
    Route::delete('meetings/{meeting}', [\App\Http\Controllers\MeetingController::class, 'destroy'])->name('meetings.destroy');
    Route::inertia('potential-clients', 'potential-clients')->name('potential-clients');
    Route::inertia('ideas', 'ideas')->name('ideas');
    Route::inertia('fee-management', 'fee-management')->name('fee-management');
    Route::inertia('deadlines', 'deadlines')->name('deadlines');
    Route::inertia('networking', 'networking')->name('networking');
});

require __DIR__ . '/settings.php';
