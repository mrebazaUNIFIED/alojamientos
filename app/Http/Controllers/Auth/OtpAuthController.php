<?php

namespace App\Http\Controllers\Auth;

use App\Http\Controllers\Controller;
use App\Services\OtpService;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Inertia\Inertia;
use Inertia\Response;
use Illuminate\Http\RedirectResponse;

class OtpAuthController extends Controller
{
  public function __construct(
    private readonly OtpService $otpService
  ) {}

  // ─── PASO 1: Mostrar formulario de email ──────────────────────────────────

  public function showEmailForm(): Response
  {
    return Inertia::render('Auth/OtpEmail');
  }

  // ─── PASO 1: Enviar OTP ───────────────────────────────────────────────────

  public function sendOtp(Request $request): RedirectResponse
  {
    $request->validate([
      'email' => ['required', 'email', 'max:255'],
    ], [
      'email.required' => 'Ingresa tu correo electrónico.',
      'email.email' => 'El correo no tiene un formato válido.',
    ]);

    $email = strtolower(trim($request->email));

    $sent = $this->otpService->sendOtp($email, $request->ip());

    if (!$sent) {
      return back()->withErrors([
        'email' => 'Demasiados intentos. Espera unos minutos e intenta de nuevo.',
      ]);
    }

    // Guardar email en sesión para el paso 2
    session(['otp_email' => $email]);

    return redirect()->route('otp.verify.form')
      ->with('status', "Código enviado a {$email}");
  }

  // ─── PASO 2: Mostrar formulario de código ─────────────────────────────────

  public function showVerifyForm(): Response|RedirectResponse
  {
    if (!session('otp_email')) {
      return redirect()->route('login');
    }

    return Inertia::render('Auth/OtpVerify', [
      'email' => session('otp_email'),
      'status' => session('status'),
    ]);
  }

  // ─── PASO 2: Verificar código e iniciar sesión ────────────────────────────

  public function verifyOtp(Request $request): RedirectResponse
  {
    $request->validate([
      'code' => ['required', 'string', 'size:6', 'regex:/^[0-9]{6}$/'],
    ], [
      'code.required' => 'Ingresa el código de 6 dígitos.',
      'code.size' => 'El código debe tener exactamente 6 dígitos.',
      'code.regex' => 'El código solo debe contener números.',
    ]);

    $email = session('otp_email');

    if (!$email) {
      return redirect()->route('login')
        ->withErrors(['email' => 'Sesión expirada. Intenta de nuevo.']);
    }

    $user = $this->otpService->verifyOtp($email, $request->code);

    if (!$user) {
      return back()->withErrors([
        'code' => 'Código incorrecto o expirado. Verifica e intenta de nuevo.',
      ]);
    }

    if ($user->status === 'suspended') {
      return back()->withErrors([
        'code' => 'Tu cuenta está suspendida. Contacta al soporte.',
      ]);
    }

    // Limpiar sesión OTP
    session()->forget('otp_email');

    // Login
    Auth::login($user, remember: true);
    $request->session()->regenerate();

    return redirect()->intended($this->redirectByRole($user));
  }

  // ─── Reenviar código ──────────────────────────────────────────────────────

  public function resendOtp(Request $request): RedirectResponse
  {
    $email = session('otp_email');

    if (!$email) {
      return redirect()->route('login');
    }

    $sent = $this->otpService->sendOtp($email, $request->ip());

    if (!$sent) {
      return back()->withErrors([
        'code' => 'Demasiados intentos. Espera unos minutos.',
      ]);
    }

    return back()->with('status', 'Nuevo código enviado a tu correo.');
  }

  // ─── Logout ───────────────────────────────────────────────────────────────

  public function logout(Request $request): RedirectResponse
  {
    Auth::logout();
    $request->session()->invalidate();
    $request->session()->regenerateToken();

    return redirect()->route('home');
  }

  // ─── Redirección por rol ──────────────────────────────────────────────────

  private function redirectByRole(User $user): string
  {
    return match ($user->role) {
      'admin' => route('admin.dashboard'),
      'host' => route('host.dashboard'),
      default => route('home'), // guest → página principal
    };
  }
}
