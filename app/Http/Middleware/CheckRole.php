<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;

// Uso en rutas: middleware('role:admin') o middleware('role:admin,host')
class CheckRole
{
  public function handle(Request $request, Closure $next, string ...$roles): Response
  {
    $user = $request->user();

    if (!$user || !in_array($user->role, $roles)) {
      if ($request->expectsJson()) {
        return response()->json(['message' => 'No autorizado.'], 403);
      }

      abort(403, 'No tienes permiso para acceder a esta sección.');
    }

    return $next($request);
  }
}
