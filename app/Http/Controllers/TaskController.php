<?php

namespace App\Http\Controllers;

use App\Models\Task;
use Illuminate\Http\Request;
use Inertia\Inertia;

class TaskController extends Controller
{
    public function index(Request $request)
    {
        $companyId = $request->session()->get('active_company_id');

        if (!$companyId) {
            return Inertia::render('daily-tasks', ['tasks' => []]);
        }

        $tasks = $request->user()
            ->tasks()
            ->where('company_id', $companyId)
            ->latest()
            ->get();

        return Inertia::render('daily-tasks', [
            'tasks' => $tasks,
        ]);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'title' => 'required|string|max:255',
            'category' => 'required|in:urgent,important,to_do',
            'status' => 'required|in:today,later',
            'notes' => 'nullable|string',
        ]);

        $companyId = $request->session()->get('active_company_id');

        if (!$companyId) {
            return back()->with('error', 'Please select a company first.');
        }

        $request->user()->tasks()->create([
            ...$validated,
            'company_id' => $companyId,
        ]);

        return back();
    }

    public function update(Request $request, Task $task)
    {
        if ($task->user_id !== $request->user()->id) {
            abort(403);
        }

        $validated = $request->validate([
            'title' => 'sometimes|required|string|max:255',
            'category' => 'sometimes|required|in:urgent,important,to_do',
            'status' => 'sometimes|required|in:today,later,completed',
            'notes' => 'nullable|string',
        ]);

        $task->update($validated);

        return back();
    }

    public function destroy(Request $request, Task $task)
    {
        if ($task->user_id !== $request->user()->id) {
            abort(403);
        }

        $task->delete();

        return back();
    }
}
