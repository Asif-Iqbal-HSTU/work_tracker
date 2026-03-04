<?php

namespace App\Http\Middleware;

use Illuminate\Http\Request;
use Inertia\Middleware;

class HandleInertiaRequests extends Middleware
{
    /**
     * The root template that's loaded on the first page visit.
     *
     * @see https://inertiajs.com/server-side-setup#root-template
     *
     * @var string
     */
    protected $rootView = 'app';

    /**
     * Determines the current asset version.
     *
     * @see https://inertiajs.com/asset-versioning
     */
    public function version(Request $request): ?string
    {
        return parent::version($request);
    }

    /**
     * Define the props that are shared by default.
     *
     * @see https://inertiajs.com/shared-data
     *
     * @return array<string, mixed>
     */
    public function share(Request $request): array
    {
        $user = $request->user();

        $companies = [];
        $activeCompany = null;

        if ($user) {
            $companies = $user->companies()->orderBy('id')->get();
            $activeCompanyId = $request->session()->get('active_company_id');

            if ($activeCompanyId) {
                $activeCompany = $companies->firstWhere('id', $activeCompanyId);
            }

            if (!$activeCompany && $companies->isNotEmpty()) {
                $activeCompany = $companies->first();
                $request->session()->put('active_company_id', $activeCompany->id);
            }
        }

        return [
            ...parent::share($request),
            'name' => config('app.name'),
            'auth' => [
                'user' => $user,
            ],
            'companies' => $companies,
            'activeCompany' => $activeCompany,
            'sidebarOpen' => !$request->hasCookie('sidebar_state') || $request->cookie('sidebar_state') === 'true',
        ];
    }
}
