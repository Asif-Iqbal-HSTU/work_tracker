<?php

namespace App\Http\Controllers;

use App\Models\FeeRecord;
use Illuminate\Http\Request;
use Inertia\Inertia;

class FeeRecordController extends Controller
{
    public function index(Request $request)
    {
        $companyId = $request->session()->get('active_company_id');

        if (! $companyId) {
            return Inertia::render('fee-management', ['feeRecords' => []]);
        }

        $feeRecords = $request->user()
            ->feeRecords()
            ->where('company_id', $companyId)
            ->latest()
            ->get();

        return Inertia::render('fee-management', [
            'feeRecords' => $feeRecords,
        ]);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'client_name' => 'required|string|max:255',
            'amount' => 'required|numeric|min:0',
            'probability' => 'required|in:high,medium,low',
        ]);

        $companyId = $request->session()->get('active_company_id');

        if (! $companyId) {
            return back()->with('error', 'Please select a company first.');
        }

        $request->user()->feeRecords()->create([
            ...$validated,
            'company_id' => $companyId,
        ]);

        return back();
    }

    public function update(Request $request, FeeRecord $feeRecord)
    {
        if ($feeRecord->user_id !== $request->user()->id) {
            abort(403);
        }

        $validated = $request->validate([
            'client_name' => 'sometimes|required|string|max:255',
            'amount' => 'sometimes|required|numeric|min:0',
            'probability' => 'sometimes|required|in:high,medium,low',
        ]);

        $feeRecord->update($validated);

        return back();
    }

    public function destroy(Request $request, FeeRecord $feeRecord)
    {
        if ($feeRecord->user_id !== $request->user()->id) {
            abort(403);
        }

        $feeRecord->delete();

        return back();
    }
}
