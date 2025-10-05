<?php

namespace App\Providers;

use App\Models\User;
use Illuminate\Support\Facades\Gate;
use Illuminate\Support\ServiceProvider;

class AppServiceProvider extends ServiceProvider
{
    /**
     * Register any application services.
     */
    public function register(): void
    {
        //
    }

    /**
     * Bootstrap any application services.
     */
    public function boot(): void
    {
        Gate::define('manage-users', function (User $user) {
            return in_array($user->subUnit?->name, [
                'Admin',

            ]);
        });

        Gate::define('create-requests-for-others', function (User $user) {
            return in_array($user->department?->name, [
                'Admin & Human Resources',

            ]);
        });
    }
}
