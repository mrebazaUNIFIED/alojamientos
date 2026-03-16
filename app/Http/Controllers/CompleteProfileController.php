<?php

namespace App\Http\Controllers;

use App\Models\HostProfile;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Http\RedirectResponse;
use Illuminate\Support\Facades\Auth;
use Inertia\Inertia;
use Inertia\Response;

class CompleteProfileController extends Controller
{
  // ─── Mostrar formulario ───────────────────────────────────────────────────

  public function show(): Response
  {
    /** @var User $user */
    $user = Auth::user();

    return Inertia::render('Auth/CompleteProfile', [
      'role'  => $user->role,
      'email' => $user->email,
    ]);
  }

  // ─── Guardar perfil guest ─────────────────────────────────────────────────

  public function storeGuest(Request $request): RedirectResponse
  {
    $request->validate([
      'name'            => ['required', 'string', 'min:3', 'max:100'],
      'phone'           => ['required', 'string', 'min:7', 'max:20'],
      'document_number' => ['required', 'string', 'min:8', 'max:20'],
      'gender'          => ['required', 'in:male,female,other,prefer_not'],
    ], [
      'name.required'            => 'Ingresa tu nombre completo.',
      'name.min'                 => 'El nombre debe tener al menos 3 caracteres.',
      'phone.required'           => 'Ingresa tu número de teléfono.',
      'document_number.required' => 'Ingresa tu número de documento.',
      'document_number.min'      => 'El documento debe tener al menos 8 caracteres.',
      'gender.required'          => 'Selecciona tu género.',
      'gender.in'                => 'Selecciona una opción válida.',
    ]);

    /** @var User $user */
    $user = Auth::user();

    $user->update([
      'name'              => $request->name,
      'phone'             => $request->phone,
      'document_number'   => $request->document_number,
      'gender'            => $request->gender,
      'profile_completed' => true,
    ]);

    return redirect()->route('home');
  }

  // ─── Guardar perfil anfitrión ─────────────────────────────────────────────

  public function storeHost(Request $request): RedirectResponse
  {
    $request->validate([
      'name'            => ['required', 'string', 'min:3', 'max:100'],
      'phone'           => ['required', 'string', 'min:7', 'max:20'],
      'document_number' => ['required', 'string', 'min:8', 'max:20'],
      'business_name'   => ['required', 'string', 'min:3', 'max:150'],
      'bank_account'    => ['required', 'string', 'min:8', 'max:50'],
    ], [
      'name.required'           => 'Ingresa tu nombre completo.',
      'phone.required'          => 'Ingresa tu número de teléfono.',
      'document_number.required' => 'Ingresa tu número de documento.',
      'business_name.required'  => 'Ingresa el nombre de tu negocio.',
      'bank_account.required'   => 'Ingresa tu número de cuenta bancaria.',
    ]);

    /** @var User $user */
    $user = Auth::user();

    $user->update([
      'name'              => $request->name,
      'phone'             => $request->phone,
      'document_number'   => $request->document_number,
      'profile_completed' => true,
    ]);

    HostProfile::updateOrCreate(
      ['user_id' => $user->id],
      [
        'business_name' => $request->business_name,
        'bank_account'  => $request->bank_account,
      ]
    );

    return redirect()->route('host.dashboard');
  }

  // ─── Dispatch según rol ───────────────────────────────────────────────────

  public function store(Request $request): RedirectResponse
  {
    /** @var User $user */
    $user = Auth::user();

    if ($user->role === 'host') {
      return $this->storeHost($request);
    }

    return $this->storeGuest($request);
  }
}
