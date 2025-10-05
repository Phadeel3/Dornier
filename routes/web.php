<?php

use App\Http\Controllers\DashboardController;
use App\Http\Controllers\DelegationController;
use App\Http\Controllers\DepartmentController;
use App\Http\Controllers\RequestController;
use App\Http\Controllers\RoleController;
use App\Http\Controllers\StationsController;
use App\Http\Controllers\SubUnitController;
use App\Http\Controllers\TravelRequestsController;
use App\Http\Controllers\UsersController;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\SignatureController;
use Inertia\Inertia;

Route::get('/', function () {
    return redirect()->route('login');
})->name('home');
use App\Http\Controllers\TravelRequestPdfController;

// Add these routes
Route::middleware(['auth'])->group(function () {
    // Signature upload routes
    Route::post('/settings/signature/upload', [SignatureController::class, 'upload'])->name('signature.upload');
    Route::delete('/settings/signature/delete', [SignatureController::class, 'delete'])->name('signature.delete');
});
Route::get('/travel-request/{id}/pdf', [TravelRequestPdfController::class, 'generatePdf'])->name('travelRequest.pdf');
Route::get('/travel-request/{id}/pdf/download', [TravelRequestPdfController::class, 'downloadPdf'])->name('travelRequest.pdf.download');
Route::middleware(['auth', 'verified'])->group(function () {
    Route::get('dashboard', function () {
        return Inertia::render('dashboard');
    })->name('dashboard');
    Route::get('dashboard', [DashboardController::class, 'index'])->name('dashboard');

    // users
Route::get('users', [UsersController::class, 'index'])->name('users');
Route::get('users/{id}', [UsersController::class, 'show'])->name('users.show');
Route::post('users', [UsersController::class, 'store'])->name('users.store');
Route::put('/users/{user}', [UsersController::class, 'update'])->name('users.update');
Route::delete('/users/{id}', [UsersController::class, 'destroy'])->name('users.destroy');

    // requests
    Route::post('travel-request', [TravelRequestsController::class, 'store'])->name('travelRequest.store');
    Route::put('travel-request/{id}', [TravelRequestsController::class, 'update'])->name('travelRequest.update');
    Route::get('requests/{id}', [RequestController::class, 'show'])->name('requests.show');
    Route::get('requests', [RequestController::class, 'index'])->name('requests');
    Route::delete('requests/{id}', [RequestController::class, 'destroy'])->name('requests.destroy');
    Route::post('requests/{requestModel}/approve', [RequestController::class, 'handleDecision'])->name('requests.approve');
    Route::post('requests/{requestModel}/resubmit', [RequestController::class, 'resubmit'])->name('requests.resubmit');

    // departments
    Route::get('departments', [DepartmentController::class, 'index'])->name('departments');
    Route::get('departments/{id}', [DepartmentController::class, 'show'])->name('departments.show');
    Route::put('departments/{id}/head', [DepartmentController::class, 'updateHead'])->name('departments.updateHead');
    Route::post('departments', [DepartmentController::class, 'store'])->name('departments.store');
    Route::delete('/departments/{id}', [DepartmentController::class, 'destroy'])->name('departments.destroy');
    Route::get('/departments/{department}/subunits', [SubUnitController::class, 'index'])
        ->name('departments.subunits');

    // sub-units
    Route::get('/subunits', [SubUnitController::class, 'index'])->name('subunits.index');
    Route::post('/subunits', [SubUnitController::class, 'store'])->name('subunits.store');
    Route::get('/subunits/{subUnit}', [SubUnitController::class, 'show'])->name('subunits.show');
    Route::delete('/subunits/{subUnit}', [SubUnitController::class, 'destroy'])->name('subunits.destroy');
    Route::put('/subunits/{subUnit}/head', [SubUnitController::class, 'updateHead'])
        ->name('subunits.updateHead');

    // delegations
    Route::get('/delegations', [DelegationController::class, 'index'])->name('delegations.index');
    Route::post('/delegations', [DelegationController::class, 'store'])->name('delegations.create');
    Route::delete('/delegations/{delegation}', [DelegationController::class, 'destroy'])->name('delegations.destroy');

    // roles
    Route::get('/roles', [RoleController::class, 'index'])->name('roles.index');
    Route::post('/roles', [RoleController::class, 'store'])->name('roles.store');
    Route::put('/roles/{role}', [RoleController::class, 'update'])->name('roles.update');

    // stations
    Route::get('/stations', [StationsController::class, 'index'])->name('stations.index');
    Route::post('/stations', [StationsController::class, 'store'])->name('stations.store');
});

require __DIR__.'/settings.php';
require __DIR__.'/auth.php';
