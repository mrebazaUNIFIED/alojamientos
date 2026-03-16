<?php

namespace App\Http\Middleware;

use Illuminate\Http\Request;
use Inertia\Middleware;
use App\Models\PlatformNotification;

class HandleInertiaRequests extends Middleware
{
  /**
   * The root template that is loaded on the first page visit.
   *
   * @var string
   */
  protected $rootView = 'app';

  /**
   * Determine the current asset version.
   */
  public function version(Request $request): string|null
  {
    return parent::version($request);
  }

  /**
   * Define the props that are shared by default.
   *
   * @return array<string, mixed>
   */
  public function share(Request $request): array
  {
    $user = $request->user();

    $notifications = [];
    $unreadCount = 0;

    if ($user) {
        $unreadCount = PlatformNotification::where('user_id', $user->id)->unread()->count();
        $notifications = PlatformNotification::where('user_id', $user->id)
            ->latest()
            ->take(5)
            ->get()
            ->map(fn($n) => [
                'id'         => $n->id,
                'type'       => $n->type,
                'title'      => $n->title,
                'body'       => $n->body,
                'is_read'    => $n->is_read,
                'time'       => $n->created_at->diffForHumans(),
            ]);
    }

    return array_merge(parent::share($request), [
      'auth' => [
        'user' => $user ? [
          'id'    => $user->id,
          'name'  => $user->name,
          'email' => $user->email,
          'role'  => $user->role,
          'avatar' => $user->avatar,
          'phone' => $user->phone,
          'document_number' => $user->document_number,
          'gender' => $user->gender,
        ] : null,
      ],
      'globalNotifications' => [
          'items' => $notifications,
          'unreadCount' => $unreadCount,
      ],
    ]);
  }
}
