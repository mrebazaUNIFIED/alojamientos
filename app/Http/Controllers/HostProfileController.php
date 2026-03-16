<?php

namespace App\Http\Controllers;

use App\Models\User;
use Illuminate\Http\Request;
use Inertia\Inertia;

class HostProfileController extends Controller
{
  public function index()
  {
    /** @var User $user */
    $user = auth()->user();
    $user->load('hostProfile');

    return Inertia::render('Host/Perfil/Perfil', [
      'user'    => $user,
      'profile' => $user->hostProfile,
    ]);
  }

  public function update(Request $request)
  {
    /** @var User $user */
    $user    = auth()->user();
    $profile = $user->hostProfile;

    $request->validate([
      'name'          => 'required|string|max:255',
      'phone'         => 'nullable|string|max:20',
      'business_name' => 'nullable|string|max:255',
      'ruc'           => 'nullable|string|max:11',
      'bio'           => 'nullable|string|max:1000',
      'bank_account'  => 'nullable|string|max:255',

      'notify_new_reservation' => 'boolean',
      'notify_cancellation'    => 'boolean',
      'notify_review'          => 'boolean',
      'notify_low_balance'     => 'boolean',
      'low_balance_threshold'  => 'nullable|numeric|min:0',
    ]);

    $user->update([
      'name'  => $request->name,
      'phone' => $request->phone,
    ]);

    $profile->update($request->only([
      'business_name',
      'ruc',
      'bio',
      'bank_account',
      'notify_new_reservation',
      'notify_cancellation',
      'notify_review',
      'notify_low_balance',
      'low_balance_threshold',
    ]));

    return back()->with('success', 'Perfil actualizado correctamente.');
  }
}
