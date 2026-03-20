<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Inertia\Inertia;
use App\Models\User;
use App\Models\Property;
use App\Models\Reservation;
use Carbon\Carbon;

class AdminController extends Controller
{
    public function index()
    {
        $ingresosTotales = Reservation::where('status', 'checked_out')->sum('platform_fee') ?? 0;
        $totalReservas = Reservation::count();
        $nuevosAnfitriones = User::where('role', 'host')
            ->where('created_at', '>=', now()->subDays(30))
            ->count();
        $usuariosActivos = User::where('status', 'active')->count();

        // Chart Bars (Crecimiento de ingresos mensual - ultimos 12 meses)
        $chartBars = [];
        for ($i = 11; $i >= 0; $i--) {
            $month = now()->subMonths($i);
            $totalMonth = Reservation::where('status', 'checked_out')
                ->whereMonth('created_at', $month->month)
                ->whereYear('created_at', $month->year)
                ->sum('platform_fee') ?? 0;
            
            $chartBars[] = [
                'month' => substr($month->translatedFormat('M'), 0, 3), // e.g. Ene
                'total' => (float)$totalMonth,
            ];
        }
        $maxTotal = max(array_column($chartBars, 'total')) ?: 1;
        foreach($chartBars as &$bar) {
            $h = round(($bar['total'] / $maxTotal) * 100);
            $bar['h'] = max(5, $h) . '%'; // Min 5% so it's visible
        }

        $pendingProperties = Property::with('host')
            ->where('status', 'pending')
            ->latest()
            ->take(5)
            ->get()
            ->map(function ($property) {
                return [
                    'id' => $property->id,
                    'name' => $property->name,
                    'host' => $property->host ? $property->host->name : 'N/A',
                    'location' => $property->district . ', ' . $property->city,
                    'date' => $property->created_at->format('Md, Y'),
                ];
            });

        $recentHosts = User::where('role', 'host')->latest()->take(2)->get()->map(function($user) {
            return [
                'iconType' => 'user',
                'bold' => $user->name,
                'text' => 'Nuevo anfitrión',
                'suffix' => 'registrado',
                'time' => $user->created_at->diffForHumans()
            ];
        });

        $recentReservations = Reservation::with('property')->latest()->take(2)->get()->map(function($res) {
            return [
                'iconType' => 'receipt',
                'bold' => $res->property ? $res->property->name : 'N/A',
                'text' => 'Reserva en',
                'suffix' => '',
                'time' => $res->created_at->diffForHumans()
            ];
        });

        $recentActivity = $recentHosts->concat($recentReservations)->sortByDesc('time')->values()->all();

        return Inertia::render('Admin/Index', [
            'stats' => [
                'ingresosTotales' => (float)$ingresosTotales,
                'totalReservas' => $totalReservas,
                'nuevosAnfitriones' => $nuevosAnfitriones,
                'usuariosActivos' => $usuariosActivos,
            ],
            'chartBars' => $chartBars,
            'pendingProperties' => $pendingProperties,
            'recentActivity' => $recentActivity,
            'statusDistribution' => Reservation::selectRaw('status, count(*) as count')->groupBy('status')->get(),
        ]);
    }
}
