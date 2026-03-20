<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Inertia\Inertia;
use App\Models\BalanceTransaction;
use App\Models\Reservation;

class AdminFinanzasController extends Controller
{
    // ── Movimientos ────────────────────────────────────────────────────────────
    public function movements(Request $request)
    {
        $query = BalanceTransaction::with(['host', 'reservation'])
            ->latest();

        if ($search = $request->input('search')) {
            $query->whereHas('host', fn($q) => $q->where('name', 'like', "%{$search}%"));
        }
        if ($type = $request->input('type')) {
            $query->where('type', $type);
        }

        $movements = $query->paginate(20)->through(function ($t) {
            return [
                'id'          => $t->id,
                'host'        => $t->host?->name ?? 'N/A',
                'type'        => $t->type,
                'type_label'  => $t->typeLabel(),
                'is_credit'   => $t->isCredit(),
                'amount'      => 'S/ ' . number_format(abs((float)$t->amount), 2),
                'balance_after' => 'S/ ' . number_format((float)$t->balance_after, 2),
                'notes'       => $t->notes,
                'date'        => $t->created_at->format('d M Y, H:i'),
            ];
        });

        $totalCredits = BalanceTransaction::whereIn('type', ['recharge', 'refund', 'adjustment'])->sum('amount');
        $totalDebits  = BalanceTransaction::whereIn('type', ['deduction', 'commission'])->sum('amount');

        return Inertia::render('Admin/Finanzas/Movimientos', [
            'movements'    => $movements,
            'filters'      => $request->only(['search', 'type']),
            'summary'      => [
                'totalCredits' => 'S/ ' . number_format((float)$totalCredits, 2),
                'totalDebits'  => 'S/ ' . number_format(abs((float)$totalDebits), 2),
                'net'          => 'S/ ' . number_format((float)($totalCredits - abs((float)$totalDebits)), 2),
            ],
        ]);
    }

    // ── Comisiones ─────────────────────────────────────────────────────────────
    public function commissions(Request $request)
    {
        $query = Reservation::with(['property', 'guest'])
            ->whereNotIn('status', ['pending', 'cancelled'])
            ->latest();

        if ($search = $request->input('search')) {
            $query->whereHas('property', fn($q) => $q->where('name', 'like', "%{$search}%"))
                  ->orWhereHas('guest', fn($q) => $q->where('name', 'like', "%{$search}%"));
        }

        $commissions = $query->paginate(20)->through(function ($r) {
            return [
                'id'           => $r->id,
                'code'         => $r->code,
                'guest'        => $r->guest?->name ?? 'N/A',
                'property'     => $r->property?->name ?? 'N/A',
                'check_in'     => $r->check_in->format('d M Y'),
                'check_out'    => $r->check_out->format('d M Y'),
                'subtotal'     => 'S/ ' . number_format((float)$r->subtotal, 2),
                'platform_fee' => 'S/ ' . number_format((float)$r->platform_fee, 2),
                'total'        => 'S/ ' . number_format((float)$r->total, 2),
                'status'       => $r->status,
            ];
        });

        $totalCommissions = Reservation::whereNotIn('status', ['pending', 'cancelled'])->sum('platform_fee');
        $totalRevenue     = Reservation::whereNotIn('status', ['pending', 'cancelled'])->sum('total');
        $commissionRate   = $totalRevenue > 0 ? round($totalCommissions / $totalRevenue * 100, 1) : 0;

        return Inertia::render('Admin/Finanzas/Comisiones', [
            'commissions' => $commissions,
            'filters'     => $request->only(['search']),
            'summary'     => [
                'totalCommissions' => 'S/ ' . number_format((float)$totalCommissions, 2),
                'totalRevenue'     => 'S/ ' . number_format((float)$totalRevenue, 2),
                'commissionRate'   => $commissionRate . '%',
            ],
        ]);
    }

    // ── Reportes ───────────────────────────────────────────────────────────────
    public function reports(Request $request)
    {
        $startDate = $request->input('start_date') ? \Carbon\Carbon::parse($request->input('start_date'))->startOfDay() : now()->startOfYear();
        $endDate = $request->input('end_date') ? \Carbon\Carbon::parse($request->input('end_date'))->endOfDay() : now()->endOfDay();

        // Monthly revenue for the selected range or last 12 months
        $monthlyRevenue = [];
        $monthsToFetch = $request->input('start_date') ? $startDate->diffInMonths($endDate) + 1 : 12;
        
        for ($i = $monthsToFetch - 1; $i >= 0; $i--) {
            $month = (clone $endDate)->subMonths($i);
            $revenue  = Reservation::where('status', 'checked_out')
                ->whereMonth('created_at', $month->month)
                ->whereYear('created_at', $month->year)
                ->sum('total') ?? 0;
            $fees = Reservation::where('status', 'checked_out')
                ->whereMonth('created_at', $month->month)
                ->whereYear('created_at', $month->year)
                ->sum('platform_fee') ?? 0;
            
            $monthlyRevenue[] = [
                'month'   => $month->format('M Y'),
                'revenue' => (float)$revenue,
                'fees'    => (float)$fees,
            ];
        }

        // Filtered summary for the specific range
        $totalRevenue = Reservation::where('status', 'checked_out')
            ->whereBetween('created_at', [$startDate, $endDate])
            ->sum('total');

        $totalFees = Reservation::where('status', 'checked_out')
            ->whereBetween('created_at', [$startDate, $endDate])
            ->sum('platform_fee');

        $totalReservations = Reservation::where('status', 'checked_out')
            ->whereBetween('created_at', [$startDate, $endDate])
            ->count();

        // Top properties in the range
        $topProperties = Reservation::with('property')
            ->where('status', 'checked_out')
            ->whereBetween('created_at', [$startDate, $endDate])
            ->selectRaw('property_id, SUM(total) as total_revenue, COUNT(*) as total_reservations')
            ->groupBy('property_id')
            ->orderByDesc('total_revenue')
            ->take(5)
            ->get()
            ->map(fn($r) => [
                'property'            => $r->property?->name ?? 'N/A',
                'total_revenue'       => (float)$r->total_revenue,
                'total_reservations'  => $r->total_reservations,
            ]);

        return Inertia::render('Admin/Finanzas/Reportes', [
            'monthlyRevenue'     => $monthlyRevenue,
            'topProperties'      => $topProperties,
            'filters'            => [
                'start_date' => $startDate->format('Y-m-d'),
                'end_date'   => $endDate->format('Y-m-d'),
            ],
            'summary'            => [
                'totalRevenue'      => (float)$totalRevenue,
                'totalFees'         => (float)$totalFees,
                'totalReservations' => $totalReservations,
                'range'             => $startDate->format('d M Y') . ' - ' . $endDate->format('d M Y'),
            ],
        ]);
    }
}
