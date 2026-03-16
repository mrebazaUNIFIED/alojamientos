<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;

// Redirige al usuario a completar su perfil si aún no lo ha hecho.
// Se aplica a todas las rutas protegidas excepto la propia ruta de completar perfil.
class EnsureProfileCompleted
{
  public function handle(Request $request, Closure $next): Response
  {
    $user = $request->user();

    if (!$user) return $next($request);

    if ($user->isAdmin()) return $next($request);

    if (!$user->profile_completed && !$request->routeIs('profile.complete*')) {
      return redirect()->route('profile.complete');
    }

    return $next($request);
  }
}
