<?php

use Illuminate\Support\Facades\Route;
use Laravel\Fortify\Features;

Route::inertia('/', 'welcome', [
    'canRegister' => Features::enabled(Features::registration()),
])->name('home');

Route::middleware(['auth', 'verified'])->group(function () {
    Route::post('/companies/{company}/switch', \App\Http\Controllers\CompanySwitchController::class)->name('companies.switch');

    Route::get('dashboard', \App\Http\Controllers\DashboardController::class)->name('dashboard');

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

    // Potential Clients
    Route::get('potential-clients', [\App\Http\Controllers\PotentialClientController::class, 'index'])->name('potential-clients.index');
    Route::post('potential-clients', [\App\Http\Controllers\PotentialClientController::class, 'store'])->name('potential-clients.store');
    Route::put('potential-clients/{potential_client}', [\App\Http\Controllers\PotentialClientController::class, 'update'])->name('potential-clients.update');
    Route::delete('potential-clients/{potential_client}', [\App\Http\Controllers\PotentialClientController::class, 'destroy'])->name('potential-clients.destroy');

    // Ideas
    Route::get('ideas', [\App\Http\Controllers\IdeaController::class, 'index'])->name('ideas.index');
    Route::post('ideas', [\App\Http\Controllers\IdeaController::class, 'store'])->name('ideas.store');
    Route::put('ideas/{idea}', [\App\Http\Controllers\IdeaController::class, 'update'])->name('ideas.update');
    Route::delete('ideas/{idea}', [\App\Http\Controllers\IdeaController::class, 'destroy'])->name('ideas.destroy');

    // Fee Management
    Route::get('fee-management', [\App\Http\Controllers\FeeRecordController::class, 'index'])->name('fee-management.index');
    Route::post('fee-management', [\App\Http\Controllers\FeeRecordController::class, 'store'])->name('fee-management.store');
    Route::put('fee-management/{fee_record}', [\App\Http\Controllers\FeeRecordController::class, 'update'])->name('fee-management.update');
    Route::delete('fee-management/{fee_record}', [\App\Http\Controllers\FeeRecordController::class, 'destroy'])->name('fee-management.destroy');

    // Deadlines
    Route::get('deadlines', [\App\Http\Controllers\DeadlineController::class, 'index'])->name('deadlines.index');
    Route::post('deadlines', [\App\Http\Controllers\DeadlineController::class, 'store'])->name('deadlines.store');
    Route::put('deadlines/{deadline}', [\App\Http\Controllers\DeadlineController::class, 'update'])->name('deadlines.update');
    Route::delete('deadlines/{deadline}', [\App\Http\Controllers\DeadlineController::class, 'destroy'])->name('deadlines.destroy');

    // Networking / Contacts
    Route::get('networking', [\App\Http\Controllers\ContactController::class, 'index'])->name('networking.index');
    Route::post('networking', [\App\Http\Controllers\ContactController::class, 'store'])->name('networking.store');
    Route::put('networking/{contact}', [\App\Http\Controllers\ContactController::class, 'update'])->name('networking.update');
    Route::delete('networking/{contact}', [\App\Http\Controllers\ContactController::class, 'destroy'])->name('networking.destroy');
});

require __DIR__.'/settings.php';
