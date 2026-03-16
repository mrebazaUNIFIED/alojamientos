<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Facades\Cache;

class PlatformSetting extends Model
{
  protected $fillable = [
    'key',
    'value',
    'type',
    'group',
    'label',
  ];

    // ─── Helpers estáticos ────────────────────────────────────────────────────

  /**
   * Obtener un valor de configuración con caché.
   * Uso: PlatformSetting::get('platform_fee_percent', 10)
   */
  public static function get(string $key, mixed $default = null): mixed
  {
    return Cache::remember("setting_{$key}", 3600, function () use ($key, $default) {
      $setting = static::where('key', $key)->first();

      if (!$setting) return $default;

      return match ($setting->type) {
        'boolean' => filter_var($setting->value, FILTER_VALIDATE_BOOLEAN),
        'number'  => is_numeric($setting->value) ? (float) $setting->value : $default,
        'json'    => json_decode($setting->value, true),
        default   => $setting->value,
      };
    });
  }

  /**
   * Guardar un valor e invalidar caché.
   * Uso: PlatformSetting::set('platform_fee_percent', 12)
   */
  public static function set(string $key, mixed $value): void
  {
    static::updateOrCreate(
      ['key' => $key],
      ['value' => is_array($value) ? json_encode($value) : (string) $value]
    );

    Cache::forget("setting_{$key}");
  }

  // ─── Scopes ───────────────────────────────────────────────────────────────

  public function scopeByGroup($query, string $group)
  {
    return $query->where('group', $group);
  }
}
