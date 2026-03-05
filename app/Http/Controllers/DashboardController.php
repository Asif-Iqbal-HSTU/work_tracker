<?php

namespace App\Http\Controllers;

use App\Models\Contact;
use App\Models\Deadline;
use App\Models\FeeRecord;
use App\Models\Idea;
use App\Models\Meeting;
use App\Models\PotentialClient;
use App\Models\Task;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class DashboardController extends Controller
{
    /**
     * Handle the incoming request.
     */
    public function __invoke(Request $request): Response
    {
        $companyId = session('active_company_id');
        $userId = $request->user()->id;

        return Inertia::render('dashboard', [
            'stats' => [
                'tasks' => [
                    'today' => Task::where('user_id', $userId)
                        ->where('company_id', $companyId)
                        ->where('status', 'today')
                        ->count(),
                    'later' => Task::where('user_id', $userId)
                        ->where('company_id', $companyId)
                        ->where('status', 'later')
                        ->count(),
                ],
                'meetings' => Meeting::where('user_id', $userId)
                    ->where('company_id', $companyId)
                    ->count(),
                'ideas' => Idea::where('user_id', $userId)
                    ->where('company_id', $companyId)
                    ->count(),
                'potential_clients' => PotentialClient::where('user_id', $userId)
                    ->where('company_id', $companyId)
                    ->count(),
                'fees' => [
                    'total' => FeeRecord::where('user_id', $userId)
                        ->where('company_id', $companyId)
                        ->sum('amount'),
                    'high_prob' => FeeRecord::where('user_id', $userId)
                        ->where('company_id', $companyId)
                        ->where('probability', 'high')
                        ->sum('amount'),
                ],
                'deadlines' => Deadline::where('user_id', $userId)
                    ->where('company_id', $companyId)
                    ->where('deadline_date', '>=', now())
                    ->count(),
                'contacts' => Contact::where('user_id', $userId)
                    ->where('company_id', $companyId)
                    ->count(),
            ],
        ]);
    }
}
