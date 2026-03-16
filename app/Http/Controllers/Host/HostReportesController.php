<?php

namespace App\Http\Controllers\Host;

use App\Http\Controllers\Controller;
use Illuminate\Support\Facades\Auth;
use Inertia\Inertia;
use App\Models\Reservation;
use App\Models\Room;
use App\Models\RoomType;

class HostReportesController extends Controller
{
    // ── Ocupación ──────────────────────────────────────────────────────────────
    public function occupancy()
    {
        $user = Auth::user();
        $propertyIds = $user->properties()->pluck('id');

        // Monthly occupancy for last 6 months
        $monthly = [];
        for ($i = 5; $i >= 0; $i--) {
            $month = now()->subMonths($i);
            $daysInMonth = $month->daysInMonth;

            // Total room-nights available
            $totalRooms = RoomType::whereIn('property_id', $propertyIds)->sum('total_units') ?? 0;
            $totalAvailable = $totalRooms * $daysInMonth;

            // Occupied nights
            $occupiedNights = Reservation::whereIn('property_id', $propertyIds)
                ->whereIn('status', ['confirmed', 'checked_in', 'checked_out'])
                ->whereMonth('check_in', $month->month)
                ->whereYear('check_in', $month->year)
                ->sum('nights') ?? 0;

            $pct = $totalAvailable > 0
                ? min(100, round($occupiedNights / $totalAvailable * 100, 1))
                : 0;

            $monthly[] = [
                'month'      => $month->format('M Y'),
                'occupied'   => (int)$occupiedNights,
                'available'  => (int)$totalAvailable,
                'percentage' => $pct,
            ];
        }

        // Top room types by occupancy
        $topRooms = RoomType::whereIn('property_id', $propertyIds)
            ->withCount(['reservations as confirmed_count' => function ($q) {
                $q->whereIn('status', ['confirmed', 'checked_in', 'checked_out']);
            }])
            ->orderByDesc('confirmed_count')
            ->take(5)
            ->get()
            ->map(fn($r) => [
                'name'   => $r->name,
                'count'  => $r->confirmed_count,
                'price'  => 'S/ ' . number_format((float)$r->base_price, 2),
            ]);

        // Overall stats
        $totalReservations = Reservation::whereIn('property_id', $propertyIds)
            ->whereIn('status', ['confirmed', 'checked_in', 'checked_out'])
            ->count();

        $cancelled = Reservation::whereIn('property_id', $propertyIds)
            ->where('status', 'cancelled')
            ->count();

        return Inertia::render('Host/Reportes/Ocupadas', [
            'monthly'           => $monthly,
            'topRooms'          => $topRooms,
            'totalReservations' => $totalReservations,
            'cancelled'         => $cancelled,
        ]);
    }

    // ── Rendimiento ────────────────────────────────────────────────────────────
    public function performance()
    {
        $user = Auth::user();
        $properties = $user->properties()->with(['reservations', 'allReviews'])->get();

        // Per-property performance
        $propertyStats = $properties->map(function ($prop) {
            $completedRes = $prop->reservations->whereIn('status', ['checked_out']);
            $revenue      = $completedRes->sum('total');
            $fees         = $completedRes->sum('platform_fee');
            $netRevenue   = $revenue - $fees;
            $reviews      = $prop->allReviews;
            $avgRating    = $reviews->count() > 0 ? round($reviews->avg('rating'), 1) : 0;

            return [
                'id'           => $prop->id,
                'name'         => $prop->name,
                'city'         => $prop->city,
                'revenue'      => 'S/ ' . number_format((float)$revenue, 2),
                'net_revenue'  => 'S/ ' . number_format((float)$netRevenue, 2),
                'reservations' => $completedRes->count(),
                'avg_rating'   => $avgRating,
                'reviews'      => $reviews->count(),
                'status'       => $prop->status,
            ];
        });

        // Monthly revenue for last 6 months
        $propertyIds = $properties->pluck('id');
        $monthlyRevenue = [];
        for ($i = 5; $i >= 0; $i--) {
            $month = now()->subMonths($i);
            $rev = Reservation::whereIn('property_id', $propertyIds)
                ->where('status', 'checked_out')
                ->whereMonth('created_at', $month->month)
                ->whereYear('created_at', $month->year)
                ->sum('total') ?? 0;
            $monthlyRevenue[] = [
                'month'   => $month->format('M Y'),
                'revenue' => (float)$rev,
            ];
        }

        $totalRevenue   = Reservation::whereIn('property_id', $propertyIds)->where('status', 'checked_out')->sum('total');
        $totalCompleted = Reservation::whereIn('property_id', $propertyIds)->where('status', 'checked_out')->count();

        return Inertia::render('Host/Reportes/Rendimiento', [
            'propertyStats'  => $propertyStats,
            'monthlyRevenue' => $monthlyRevenue,
            'summary'        => [
                'totalRevenue'   => 'S/ ' . number_format((float)$totalRevenue, 2),
                'totalCompleted' => $totalCompleted,
                'totalProperties'=> $properties->count(),
            ],
        ]);
    }
}
