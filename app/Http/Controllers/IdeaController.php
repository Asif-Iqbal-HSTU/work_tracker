<?php

namespace App\Http\Controllers;

use App\Models\Idea;
use Illuminate\Http\Request;
use Inertia\Inertia;

class IdeaController extends Controller
{
    public function index(Request $request)
    {
        $companyId = $request->session()->get('active_company_id');

        if (! $companyId) {
            return Inertia::render('ideas', ['ideas' => []]);
        }

        $ideas = $request->user()
            ->ideas()
            ->where('company_id', $companyId)
            ->latest()
            ->get();

        return Inertia::render('ideas', [
            'ideas' => $ideas,
        ]);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'title' => 'required|string|max:255',
            'description' => 'nullable|string',
        ]);

        $companyId = $request->session()->get('active_company_id');

        if (! $companyId) {
            return back()->with('error', 'Please select a company first.');
        }

        $request->user()->ideas()->create([
            ...$validated,
            'company_id' => $companyId,
        ]);

        return back();
    }

    public function update(Request $request, Idea $idea)
    {
        if ($idea->user_id !== $request->user()->id) {
            abort(403);
        }

        $validated = $request->validate([
            'title' => 'sometimes|required|string|max:255',
            'description' => 'nullable|string',
        ]);

        $idea->update($validated);

        return back();
    }

    public function destroy(Request $request, Idea $idea)
    {
        if ($idea->user_id !== $request->user()->id) {
            abort(403);
        }

        $idea->delete();

        return back();
    }
}
