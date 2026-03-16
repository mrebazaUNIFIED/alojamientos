<?php

namespace App\Http\Controllers;

use App\Models\User;
use App\Models\HostProfile;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Str;
use Inertia\Inertia;
use Inertia\Response;

class AdminAnfitrionesController extends Controller
{
  /**
   * Listar todos los anfitriones con su perfil
   */
  public function index(Request $request): Response
  {
    $query = User::with('hostProfile')
      ->where('role', 'host')
      ->orderBy('created_at', 'desc');

    if ($search = $request->input('search')) {
      $query->where(function ($q) use ($search) {
        $q->where('name', 'like', "%{$search}%")
          ->orWhere('email', 'like', "%{$search}%")
          ->orWhere('document_number', 'like', "%{$search}%")
          ->orWhereHas(
            'hostProfile',
            fn($q2) =>
            $q2->where('business_name', 'like', "%{$search}%")
              ->orWhere('ruc', 'like', "%{$search}%")
          );
      });
    }

    if ($status = $request->input('status')) {
      $query->where('status', $status);
    }

    if ($request->input('verified') !== null) {
      $verified = $request->boolean('verified');
      $query->whereHas(
        'hostProfile',
        fn($q) => $q->where('is_verified', $verified)
      );
    }

    $anfitriones = $query->paginate(15)->withQueryString();

    return Inertia::render('Admin/Anfitriones/Lista', [
      'anfitriones' => $anfitriones,
      'filters'     => $request->only(['search', 'status', 'verified']),
    ]);
  }

  /**
   * Mostrar formulario de creación
   */
  public function create(): Response
  {
    return Inertia::render('Admin/Anfitriones/Add');
  }

  /**
   * Guardar nuevo anfitrión.
   * No requiere contraseña — el acceso es por OTP al correo.
   */
  public function store(Request $request)
  {
    $data = $request->validate([
      // Usuario
      'name'            => ['required', 'string', 'max:255'],
      'email'           => ['required', 'email', 'unique:users,email'],
      'phone'           => ['nullable', 'string', 'max:20'],
      'document_number' => ['nullable', 'string', 'max:20'],
      'gender'          => ['nullable', 'in:male,female,other'],
      'status'          => ['required', 'in:active,inactive,suspended'],
      'password'        => ['required', 'string', 'min:8', 'confirmed'],

      // Host profile
      'balance'                => ['nullable', 'numeric', 'min:0'],
      'is_verified'            => ['boolean'],
      'business_name'          => ['nullable', 'string', 'max:255'],
      'ruc'                    => ['nullable', 'string', 'size:11'],
      'bio'                    => ['nullable', 'string', 'max:1000'],
      'bank_account'           => ['nullable', 'string', 'max:50'],
      'notify_new_reservation' => ['boolean'],
      'notify_cancellation'    => ['boolean'],
      'notify_review'          => ['boolean'],
      'notify_low_balance'     => ['boolean'],
      'low_balance_threshold'  => ['nullable', 'numeric', 'min:0'],
    ]);

    DB::transaction(function () use ($data) {
      $user = User::create([
        'name'              => $data['name'],
        'email'             => $data['email'],
        'password'          => \Illuminate\Support\Facades\Hash::make($data['password']),
        'role'              => 'host',
        'phone'             => $data['phone'] ?? null,
        'document_number'   => $data['document_number'] ?? null,
        'gender'            => $data['gender'] ?? null,
        'status'            => $data['status'],
        'profile_completed' => true,
      ]);

      $user->hostProfile()->create([
        'balance'                => $data['balance'] ?? 0,
        'is_verified'            => $data['is_verified'] ?? false,
        'verified_at'            => ($data['is_verified'] ?? false) ? now() : null,
        'business_name'          => $data['business_name'] ?? null,
        'ruc'                    => $data['ruc'] ?? null,
        'bio'                    => $data['bio'] ?? null,
        'bank_account'           => $data['bank_account'] ?? null,
        'notify_new_reservation' => $data['notify_new_reservation'] ?? true,
        'notify_cancellation'    => $data['notify_cancellation'] ?? true,
        'notify_review'          => $data['notify_review'] ?? true,
        'notify_low_balance'     => $data['notify_low_balance'] ?? true,
        'low_balance_threshold'  => $data['low_balance_threshold'] ?? 50,
      ]);
    });

    return redirect()
      ->route('admin.hosts.index')
      ->with('success', 'Anfitrión creado exitosamente.');
  }

  /**
   * Ver detalle de un anfitrión
   */
  public function show(User $user): Response
  {
    abort_if($user->role !== 'host', 404);

    $user->load([
      'hostProfile',
      'properties'          => fn($q) => $q->withCount('reservations')->latest()->take(5),
      'balanceTransactions' => fn($q) => $q->latest()->take(10),
    ]);

    return Inertia::render('Admin/Anfitriones/Show', [
      'anfitrion' => $user,
    ]);
  }

  /**
   * Mostrar formulario de edición
   */
  public function edit(User $user): Response
  {
    abort_if($user->role !== 'host', 404);

    $user->load('hostProfile');

    return Inertia::render('Admin/Anfitriones/Edit', [
      'anfitrion' => $user,
    ]);
  }

  /**
   * Actualizar anfitrión.
   * No se gestiona contraseña — el acceso es por OTP.
   */
  public function update(Request $request, User $user)
  {
    abort_if($user->role !== 'host', 404);

    $data = $request->validate([
      'name'            => ['required', 'string', 'max:255'],
      'email'           => ['required', 'email', "unique:users,email,{$user->id}"],
      'phone'           => ['nullable', 'string', 'max:20'],
      'document_number' => ['nullable', 'string', 'max:20'],
      'gender'          => ['nullable', 'in:male,female,other'],
      'status'          => ['required', 'in:active,inactive,suspended'],

      'business_name'          => ['nullable', 'string', 'max:255'],
      'ruc'                    => ['nullable', 'string', 'size:11'],
      'bio'                    => ['nullable', 'string', 'max:1000'],
      'bank_account'           => ['nullable', 'string', 'max:50'],
      'notify_new_reservation' => ['boolean'],
      'notify_cancellation'    => ['boolean'],
      'notify_review'          => ['boolean'],
      'notify_low_balance'     => ['boolean'],
      'low_balance_threshold'  => ['nullable', 'numeric', 'min:0'],
    ]);

    DB::transaction(function () use ($data, $user) {
      $user->update([
        'name'            => $data['name'],
        'email'           => $data['email'],
        'phone'           => $data['phone'] ?? null,
        'document_number' => $data['document_number'] ?? null,
        'gender'          => $data['gender'] ?? null,
        'status'          => $data['status'],
      ]);

      if (!empty($data['password'])) {
        $user->update([
          'password' => \Illuminate\Support\Facades\Hash::make($data['password']),
        ]);
      }

      $user->hostProfile()->updateOrCreate(
        ['user_id' => $user->id],
        [
          'business_name'          => $data['business_name'] ?? null,
          'ruc'                    => $data['ruc'] ?? null,
          'bio'                    => $data['bio'] ?? null,
          'bank_account'           => $data['bank_account'] ?? null,
          'notify_new_reservation' => $data['notify_new_reservation'] ?? true,
          'notify_cancellation'    => $data['notify_cancellation'] ?? true,
          'notify_review'          => $data['notify_review'] ?? true,
          'notify_low_balance'     => $data['notify_low_balance'] ?? true,
          'low_balance_threshold'  => $data['low_balance_threshold'] ?? 50,
        ]
      );
    });

    return redirect()
      ->route('admin.hosts.index')
      ->with('success', 'Anfitrión actualizado correctamente.');
  }

  /**
   * Eliminar anfitrión
   */
  public function destroy(User $user)
  {
    abort_if($user->role !== 'host', 404);

    $user->delete(); // cascadeOnDelete en hostProfile

    return redirect()
      ->route('admin.hosts.index')
      ->with('success', 'Anfitrión eliminado.');
  }

  /**
   * Activar / desactivar cuenta
   */
  public function toggleStatus(User $user)
  {
    abort_if($user->role !== 'host', 404);

    $user->update([
      'status' => $user->status === 'active' ? 'inactive' : 'active',
    ]);

    return back()->with('success', 'Estado actualizado.');
  }

  /**
   * Marcar como verificado
   */
  public function verify(User $user)
  {
    abort_if($user->role !== 'host', 404);

    $user->hostProfile()->updateOrCreate(
      ['user_id' => $user->id],
      ['is_verified' => true, 'verified_at' => now()]
    );

    return back()->with('success', 'Anfitrión verificado.');
  }
}
