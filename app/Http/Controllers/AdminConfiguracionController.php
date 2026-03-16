<?php

namespace App\Http\Controllers;

use App\Models\PlatformSetting;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class AdminConfiguracionController extends Controller
{
  // ─── General ─────────────────────────────────────────────────────────────

  public function general(): Response
  {
    $settings = PlatformSetting::byGroup('general')->get()
      ->keyBy('key')
      ->map(fn($s) => $s->value);

    return Inertia::render('Admin/Configuracion/General', [
      'settings' => [
        'platform_name'       => $settings->get('platform_name', 'Mi Plataforma'),
        'support_email'       => $settings->get('support_email', ''),
        'support_phone'       => $settings->get('support_phone', ''),
        'currency'            => $settings->get('currency', 'PEN'),
        'country'             => $settings->get('country', 'PE'),
        'maintenance_mode'    => filter_var($settings->get('maintenance_mode', false), FILTER_VALIDATE_BOOLEAN),
        'maintenance_message' => $settings->get('maintenance_message', 'Estamos en mantenimiento. Vuelve pronto.'),
      ],
    ]);
  }

  public function updateGeneral(Request $request)
  {
    $data = $request->validate([
      'platform_name'       => ['required', 'string', 'max:100'],
      'support_email'       => ['required', 'email', 'max:100'],
      'support_phone'       => ['nullable', 'string', 'max:20'],
      'currency'            => ['required', 'string', 'size:3'],
      'country'             => ['required', 'string', 'size:2'],
      'maintenance_mode'    => ['boolean'],
      'maintenance_message' => ['nullable', 'string', 'max:500'],
    ]);

    foreach ($data as $key => $value) {
      PlatformSetting::set($key, $value);
    }

    return back()->with('success', 'Configuración general guardada.');
  }

  // ─── Comisiones ──────────────────────────────────────────────────────────

  public function comisiones(): Response
  {
    $settings = PlatformSetting::byGroup('comisiones')->get()
      ->keyBy('key')
      ->map(fn($s) => $s->value);

    return Inertia::render('Admin/Configuracion/Comisiones', [
      'settings' => [
        // Único campo: porcentaje que se descuenta del saldo del anfitrión por cada reserva
        'commission_percent' => (float) $settings->get('commission_percent', 10),
      ],
    ]);
  }

  public function updateComisiones(Request $request)
  {
    $data = $request->validate([
      'commission_percent' => ['required', 'numeric', 'min:0', 'max:100'],
    ]);

    PlatformSetting::set('commission_percent', $data['commission_percent']);

    return back()->with('success', 'Comisión actualizada correctamente.');
  }
}
