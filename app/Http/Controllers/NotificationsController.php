<?php

namespace App\Http\Controllers;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Inertia\Inertia;
use App\Models\PlatformNotification;

class NotificationsController extends Controller
{
    // ── Ver todas las notificaciones ──────────────────────────────────────────
    public function index()
    {
        $user = Auth::user();

        $notifications = PlatformNotification::where('user_id', $user->id)
            ->latest()
            ->paginate(30)
            ->through(fn($n) => [
                'id'         => $n->id,
                'type'       => $n->type,
                'title'      => $n->title,
                'body'       => $n->body,
                'icon'       => $n->icon,
                'action_url' => $n->action_url,
                'is_read'    => $n->is_read,
                'date'       => $n->created_at->diffForHumans(),
                'date_full'  => $n->created_at->format('d M Y, H:i'),
            ]);

        return Inertia::render('Notifications/Index', [
            'notifications' => $notifications,
            'unreadCount'   => PlatformNotification::where('user_id', $user->id)->unread()->count(),
        ]);
    }

    // ── Marcar una como leída ─────────────────────────────────────────────────
    public function markRead(PlatformNotification $notification)
    {
        abort_if($notification->user_id !== Auth::id(), 403);
        $notification->markAsRead();
        return back();
    }

    // ── Marcar todas como leídas ──────────────────────────────────────────────
    public function markAllRead()
    {
        PlatformNotification::where('user_id', Auth::id())
            ->unread()
            ->update(['is_read' => true, 'read_at' => now()]);
        return back();
    }
}
