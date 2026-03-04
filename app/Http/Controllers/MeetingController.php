<?php

namespace App\Http\Controllers;

use App\Models\Meeting;
use Illuminate\Http\Request;
use Inertia\Inertia;

class MeetingController extends Controller
{
    public function index(Request $request)
    {
        $companyId = $request->session()->get('active_company_id');

        if (!$companyId) {
            return Inertia::render('meetings', ['meetings' => []]);
        }

        $meetings = $request->user()
            ->meetings()
            ->where('company_id', $companyId)
            ->orderBy('scheduled_at')
            ->get();

        return Inertia::render('meetings', [
            'meetings' => $meetings,
        ]);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'title' => 'required|string|max:255',
            'scheduled_at' => 'required|date',
            'link' => 'nullable|string|url|max:2048',
            'notes' => 'nullable|string',
        ]);

        $companyId = $request->session()->get('active_company_id');

        if (!$companyId) {
            return back()->with('error', 'Please select a company first.');
        }

        $request->user()->meetings()->create([
            ...$validated,
            'company_id' => $companyId,
        ]);

        return back();
    }

    public function update(Request $request, Meeting $meeting)
    {
        if ($meeting->user_id !== $request->user()->id) {
            abort(403);
        }

        $validated = $request->validate([
            'title' => 'sometimes|required|string|max:255',
            'scheduled_at' => 'sometimes|required|date',
            'link' => 'nullable|string|url|max:2048',
            'notes' => 'nullable|string',
        ]);

        $meeting->update($validated);

        return back();
    }

    public function destroy(Request $request, Meeting $meeting)
    {
        if ($meeting->user_id !== $request->user()->id) {
            abort(403);
        }

        $meeting->delete();

        return back();
    }
}
