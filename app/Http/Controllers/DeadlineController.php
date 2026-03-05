<?php

namespace App\Http\Controllers;

use App\Models\Deadline;
use Illuminate\Http\Request;
use Inertia\Inertia;

class DeadlineController extends Controller
{
    public function index(Request $request)
    {
        $companyId = $request->session()->get('active_company_id');

        if (! $companyId) {
            return Inertia::render('deadlines', ['deadlines' => []]);
        }

        $deadlines = $request->user()
            ->deadlines()
            ->where('company_id', $companyId)
            ->orderBy('deadline_date')
            ->get();

        return Inertia::render('deadlines', [
            'deadlines' => $deadlines,
        ]);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'task_name' => 'required|string|max:255',
            'deadline_date' => 'required|date',
            'notification_sent' => 'sometimes|boolean',
        ]);

        $companyId = $request->session()->get('active_company_id');

        if (! $companyId) {
            return back()->with('error', 'Please select a company first.');
        }

        $request->user()->deadlines()->create([
            ...$validated,
            'company_id' => $companyId,
        ]);

        return back();
    }

    public function update(Request $request, Deadline $deadline)
    {
        if ($deadline->user_id !== $request->user()->id) {
            abort(403);
        }

        $validated = $request->validate([
            'task_name' => 'sometimes|required|string|max:255',
            'deadline_date' => 'sometimes|required|date',
            'notification_sent' => 'sometimes|boolean',
        ]);

        $deadline->update($validated);

        return back();
    }

    public function destroy(Request $request, Deadline $deadline)
    {
        if ($deadline->user_id !== $request->user()->id) {
            abort(403);
        }

        $deadline->delete();

        return back();
    }
}
