<?php

namespace App\Http\Controllers;

use App\Models\PotentialClient;
use Illuminate\Http\Request;
use Inertia\Inertia;

class PotentialClientController extends Controller
{
    public function index(Request $request)
    {
        $companyId = $request->session()->get('active_company_id');

        if (! $companyId) {
            return Inertia::render('potential-clients', ['clients' => []]);
        }

        $clients = $request->user()
            ->potentialClients()
            ->where('company_id', $companyId)
            ->latest()
            ->get();

        return Inertia::render('potential-clients', [
            'clients' => $clients,
        ]);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'status' => 'required|in:highly_likely,likely,probably',
            'notes' => 'nullable|string',
        ]);

        $companyId = $request->session()->get('active_company_id');

        if (! $companyId) {
            return back()->with('error', 'Please select a company first.');
        }

        $request->user()->potentialClients()->create([
            ...$validated,
            'company_id' => $companyId,
        ]);

        return back();
    }

    public function update(Request $request, PotentialClient $potentialClient)
    {
        if ($potentialClient->user_id !== $request->user()->id) {
            abort(403);
        }

        $validated = $request->validate([
            'name' => 'sometimes|required|string|max:255',
            'status' => 'sometimes|required|in:highly_likely,likely,probably',
            'notes' => 'nullable|string',
        ]);

        $potentialClient->update($validated);

        return back();
    }

    public function destroy(Request $request, PotentialClient $potentialClient)
    {
        if ($potentialClient->user_id !== $request->user()->id) {
            abort(403);
        }

        $potentialClient->delete();

        return back();
    }
}
