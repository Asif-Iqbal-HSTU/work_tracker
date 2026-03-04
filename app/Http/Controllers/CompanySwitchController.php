<?php

namespace App\Http\Controllers;

use App\Models\Company;
use Illuminate\Http\Request;

class CompanySwitchController extends Controller
{
    public function __invoke(Request $request, Company $company)
    {
        if ($company->user_id !== $request->user()->id) {
            abort(403);
        }

        $request->session()->put('active_company_id', $company->id);

        return back();
    }
}
