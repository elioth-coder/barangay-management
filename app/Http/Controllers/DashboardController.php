<?php

namespace App\Http\Controllers;

use App\Models\Resident;
use App\Models\Transaction;
use Carbon\Carbon;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Inertia\Inertia;

class DashboardController extends Controller
{
    public function index(Request $request)
    {
        $totalResidents = Resident::count();

        $sexCounts = Resident::select('sex', DB::raw('count(*) as total'))
            ->groupBy('sex')
            ->get()
            ->map(function ($item) use ($totalResidents) {
                $item->percentage = $totalResidents > 0 ? round(($item->total / $totalResidents) * 100, 2) : 0;

                return $item;
            });

        $employmentCounts = Resident::select('employment_status', DB::raw('count(*) as total'))
            ->groupBy('employment_status')
            ->get()
            ->map(function ($item) use ($totalResidents) {
                $item->percentage = $totalResidents > 0 ? round(($item->total / $totalResidents) * 100, 2) : 0;

                return $item;
            });

        $certificateRequestsByMonth = DB::table('transactions')
        ->select(
            DB::raw("DATE_FORMAT(created_at, '%Y-%m') as month"),
            DB::raw('SUM(quantity) as total')
        )
        ->where('created_at', '>=', now()->subMonths(12))
        ->groupBy('month')
        ->orderBy('month')
        ->get();

        $recentRequest = Transaction::with('resident')->latest()->take(10)->get();

        $startMonth = $request->get('startMonth');
        $endMonth = $request->get('endMonth');
        $year = $request->get('year');

        $jobSeekerQuery = Transaction::where('certificate_name', 'First Time Job Seeker');

        if ($startMonth && $endMonth && $year) {
            $start = Carbon::createFromFormat('F Y', $startMonth.' '.$year)->startOfMonth();
            $end = Carbon::createFromFormat('F Y', $endMonth.' '.$year)->endOfMonth();

            $jobSeekerQuery->whereBetween('created_at', [$start, $end]);
        }

        $jobSeeker = $jobSeekerQuery->count();

        $years = Transaction::where('certificate_name', 'First Time Job Seeker')
        ->select(DB::raw('YEAR(created_at) as year'))
        ->distinct()
        ->pluck('year');

        return Inertia::render('Dashboard/Dashboard', [
            'sexCounts' => $sexCounts,
            'employmentCounts' => $employmentCounts,
            'totalResidents' => $totalResidents,
            'certificateRequestsByMonth' => $certificateRequestsByMonth,
            'recentRequest' => $recentRequest,
            'jobseeker' => $jobSeeker,
            'seekerYear' => $years,
            'filters' => [
                'startMonth' => $startMonth,
                'endMonth' => $endMonth,
                'year' => $year,
            ],
        ]);
    }
}
