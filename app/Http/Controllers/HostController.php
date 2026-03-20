<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Inertia\Inertia;
use Illuminate\Support\Facades\Auth;
use App\Models\Reservation;
use App\Models\Review;

class HostController extends Controller
{
    public function index()
    {
        $user = Auth::user();
        $hostProfile = $user->hostProfile;
        $balance = $hostProfile ? $hostProfile->balance : 0;
        
        $properties = $user->properties;
        $totalProperties = $properties->count();
        $avgRating = $properties->avg('avg_rating') ?? 0;

        $propertyIds = $properties->pluck('id');

        $activeReservationsCount = Reservation::whereIn('property_id', $propertyIds)
            ->whereIn('status', ['confirmed', 'checked_in'])
            ->count();

        $upcomingReservations = Reservation::with(['guest', 'roomType', 'property'])
            ->whereIn('property_id', $propertyIds)
            ->whereIn('status', ['pending', 'confirmed'])
            ->where('check_in', '>=', now()->startOfDay())
            ->orderBy('check_in', 'asc')
            ->take(5)
            ->get()
            ->map(function($res) {
                return [
                    'id' => $res->id,
                    'guest' => $res->guest_name ?? ($res->guest ? $res->guest->name : 'N/A'),
                    'phone' => $res->phone ?? ($res->guest ? $res->guest->phone : ''),
                    'property' => $res->property ? $res->property->name : 'N/A',
                    'room' => $res->roomType ? $res->roomType->name : 'N/A',
                    'check_in' => $res->check_in->format('M d, Y'),
                    'check_out' => $res->check_out->format('M d, Y'),
                    'arrival_time' => $res->arrival_time,
                    'total' => 'S/ ' . number_format($res->total, 2),
                    'status' => $res->status
                ];
            });

        $recentReviews = Review::with(['guest', 'property'])
            ->whereIn('property_id', $propertyIds)
            ->latest()
            ->take(3)
            ->get()
            ->map(function($review) {
                return [
                    'id' => $review->id,
                    'guest' => $review->guest ? $review->guest->name : 'N/A',
                    'property' => $review->property ? $review->property->name : 'N/A',
                    'rating' => $review->rating,
                    'comment' => $review->comment,
                    'date' => $review->created_at->diffForHumans()
                ];
            });

        return Inertia::render('Host/Index', [
            'stats' => [
                'balance' => 'S/ ' . number_format((float)$balance, 2),
                'totalProperties' => $totalProperties,
                'activeReservations' => $activeReservationsCount,
                'avgRating' => number_format((float)$avgRating, 1)
            ],
            'upcomingReservations' => $upcomingReservations,
            'recentReviews' => $recentReviews
        ]);
    }
}
