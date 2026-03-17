<?php

use Illuminate\Support\Facades\Route;
use Mcamara\LaravelLocalization\Facades\LaravelLocalization;
use App\Http\Controllers\Admin\MovieController;
use App\Http\Controllers\MovieController as PublicMovieController;
use App\Http\Controllers\Admin\PersonController;
use App\Http\Controllers\Admin\TagController;
use App\Http\Controllers\Admin\MovieScreenshotController;


Route::group([
    'prefix' => LaravelLocalization::setLocale(),
    'middleware' => ['localeSessionRedirect', 'localizationRedirect', 'localeViewPath']
], function () {
    /*Route::inertia('/', 'welcome', [
        'canRegister' => Features::enabled(Features::registration()),
    ])->name('home');*/

    Route::middleware(['auth', 'verified'])->group(function () {
        Route::get('/', fn () => redirect()->route('admin.movies.index'));
        Route::post('/admin/tags/quick-store', [TagController::class, 'quickStore'])->name('admin.tags.quick-store');
        Route::prefix('admin')->name('admin.')->group(function () {
            Route::resource('movies', MovieController::class);
            Route::resource('persons', PersonController::class);
            Route::resource('tags', TagController::class)->only(['index', 'store', 'create', 'destroy']);
            Route::resource('movies.screenshots', MovieScreenshotController::class)->only(['store', 'destroy']);
        });
        Route::inertia('dashboard', 'dashboard')->name('dashboard');
    });

    Route::get('/', fn () => redirect()->route('movies.index'));
    Route::get('/movies', [PublicMovieController::class, 'index'])->name('movies.index');
    Route::get('/movies/{movie}', [PublicMovieController::class, 'show'])->name('movies.show');
});

require __DIR__ . '/settings.php';
