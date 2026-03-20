<?php

use App\Http\Controllers\AdminController;
use App\Http\Controllers\HotelController;
use App\Http\Controllers\ProfileController;
use App\Http\Controllers\SearchController;
use App\Http\Controllers\CompleteProfileController;
use App\Http\Controllers\Auth\OtpAuthController;
use App\Http\Controllers\HostController;
use App\Http\Controllers\Host\HostBalanceController;
use App\Http\Controllers\Host\HostReportesController;
use App\Http\Controllers\Admin\AdminBalanceController;
use App\Http\Controllers\Admin\AdminFinanzasController;
use App\Http\Controllers\AdminAnfitrionesController;
use App\Http\Controllers\AdminConfiguracionController;
use App\Http\Controllers\AdminReservaController;
use App\Http\Controllers\NotificationsController;
use App\Http\Controllers\CheckoutController;
use App\Http\Controllers\HostProfileController;
use App\Http\Controllers\HostPropertyController;
use App\Http\Controllers\HostPropiedadesController;
use App\Http\Controllers\HostResenasController;
use App\Http\Controllers\HostReservasController;
use App\Http\Controllers\HostRoomsController;
use App\Http\Controllers\Auth\AuthenticatedSessionController;
use App\Http\Controllers\Auth\RegisteredUserController;
use App\Http\Controllers\Auth\PasswordResetLinkController;
use App\Http\Controllers\Auth\NewPasswordController;
use Illuminate\Foundation\Application;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

// ── Públicas ──────────────────────────────────────────────────────────────────
Route::get('/', function () {
  $districts = \App\Models\Property::whereNotNull('district')
    ->distinct()
    ->pluck('district')
    ->sort()
    ->values();

  $properties = \App\Models\Property::with(['roomTypes' => function($query) {
      $query->where('is_active', true);
  }])
  ->where('status', 'active')
  ->latest()
  ->take(6)
  ->get()
  ->map(function($property) {
      return [
          'id' => $property->id,
          'name' => $property->name,
          'slug' => $property->slug,
          'location' => $property->district . ', ' . $property->city,
          'description' => $property->description,
          'avg_rating' => $property->avg_rating,
          'stars' => $property->stars,
          'image' => $property->image_url ?? 'https://placehold.co/600x400?text=' . urlencode($property->name),
          'min_price' => $property->roomTypes->min('price'),
          'badge' => $property->avg_rating >= 9 ? 'Top Rated' : ($property->stars >= 5 ? 'Lujo' : null),
      ];
  });

  return Inertia::render('Index', [
    'canLogin' => Route::has('login'),
    'canRegister' => Route::has('register'),
    'laravelVersion' => Application::VERSION,
    'phpVersion' => PHP_VERSION,
    'districts' => $districts,
    'properties' => $properties,
  ]);
})->name('home');

Route::get('/searchresults', [SearchController::class, 'index'])->name('search.results');
Route::get('/hotel/{slug}', [HotelController::class, 'show'])->name('hotel.show');

Route::get('/checkout', [CheckoutController::class, 'index'])->name('checkout.index');
Route::post('/checkout', [CheckoutController::class, 'store'])->name('checkout.store');

// ── Auth Standard (Email/Password) ──────────────────────────────────────────
Route::middleware('guest')->group(function () {
    Route::get('/login', [App\Http\Controllers\Auth\AuthenticatedSessionController::class, 'create'])->name('login');
    Route::post('/login', [App\Http\Controllers\Auth\AuthenticatedSessionController::class, 'store']);
    
    Route::get('/register', [App\Http\Controllers\Auth\RegisteredUserController::class, 'create'])->name('register');
    Route::post('/register', [App\Http\Controllers\Auth\RegisteredUserController::class, 'store']);

    // OTP (Keep as alternative/legacy)
    Route::get('/login/otp', [OtpAuthController::class, 'showEmailForm'])->name('otp.login');
    Route::post('/login/send-otp', [OtpAuthController::class, 'sendOtp'])->name('otp.send')->middleware('throttle:10,1');
    Route::get('/login/verify', [OtpAuthController::class, 'showVerifyForm'])->name('otp.verify.form');
    Route::post('/login/verify', [OtpAuthController::class, 'verifyOtp'])->name('otp.verify')->middleware('throttle:10,1');
});

// ── Password Reset ────────────────────────────────────────────────────────────
Route::middleware('guest')->group(function () {
    Route::get('forgot-password', [PasswordResetLinkController::class, 'create'])->name('password.request');
    Route::post('forgot-password', [PasswordResetLinkController::class, 'store'])->name('password.email');
    Route::get('reset-password/{token}', [NewPasswordController::class, 'create'])->name('password.reset');
    Route::post('reset-password', [NewPasswordController::class, 'store'])->name('password.store');
});

// ── Logout ────────────────────────────────────────────────────────────────────
Route::post('/logout', [AuthenticatedSessionController::class, 'destroy'])
  ->name('logout')->middleware('auth');

// ── Completar perfil ──────────────────────────────────────────────────────────
Route::middleware(['auth'])->group(function () {
  Route::get('/complete-profile', [CompleteProfileController::class, 'show'])
    ->name('profile.complete');
  Route::post('/complete-profile', [CompleteProfileController::class, 'store'])
    ->name('profile.complete.store');
});

// ── Rutas protegidas ──────────────────────────────────────────────────────────
Route::middleware(['auth', 'profile.completed'])->group(function () {

  Route::get('/profile', [ProfileController::class, 'edit'])->name('profile.edit');
  Route::patch('/profile', [ProfileController::class, 'update'])->name('profile.update');
  Route::delete('/profile', [ProfileController::class, 'destroy'])->name('profile.destroy');

  // ── Admin ─────────────────────────────────────────────────────────────────
  Route::middleware('role:admin')->prefix('admin')->name('admin.')->group(function () {

    Route::get('/dashboard', [AdminController::class, 'index'])
      ->name('dashboard');

    // Saldo / Recargas
    Route::prefix('hosts')->name('hosts.')->group(function () {
      Route::get('/recharges', [AdminBalanceController::class, 'index'])
        ->name('recharges');
      Route::get('/recharges/{rechargeRequest}/voucher', [AdminBalanceController::class, 'viewVoucher'])
        ->name('recharges.voucher');
      Route::post('/recharges/{rechargeRequest}/approve', [AdminBalanceController::class, 'approve'])
        ->name('recharges.approve');
      Route::post('/recharges/{rechargeRequest}/reject', [AdminBalanceController::class, 'reject'])
        ->name('recharges.reject');

      //Anfitriones
      Route::get('/list', [AdminAnfitrionesController::class, 'index'])
        ->name('index');
      Route::get('/create', [AdminAnfitrionesController::class, 'create'])
        ->name('create');
      Route::post('/', [AdminAnfitrionesController::class, 'store'])
        ->name('store');
      Route::get('/{user}', [AdminAnfitrionesController::class, 'show'])
        ->name('show');
      Route::get('/{user}/edit', [AdminAnfitrionesController::class, 'edit'])
        ->name('edit');
      Route::put('/{user}', [AdminAnfitrionesController::class, 'update'])
        ->name('update');
      Route::delete('/{user}', [AdminAnfitrionesController::class, 'destroy'])
        ->name('destroy');
      Route::patch('/{user}/toggle-status', [AdminAnfitrionesController::class, 'toggleStatus'])
        ->name('toggleStatus');
      Route::patch('/{user}/verify', [AdminAnfitrionesController::class, 'verify'])
        ->name('verify');
    });

    Route::prefix('settings')->name('settings.')->group(function () {

      Route::get('/general', [AdminConfiguracionController::class, 'general'])
        ->name('general');
      Route::put('/general', [AdminConfiguracionController::class, 'updateGeneral'])
        ->name('general.update');

      Route::get('/commissions', [AdminConfiguracionController::class, 'comisiones'])
        ->name('comisiones');
      Route::put('/comisiones', [AdminConfiguracionController::class, 'updateComisiones'])
        ->name('comisiones.update');
    });

    Route::prefix('finance')->name('finance.')->group(function () {
      Route::get('/movements',   [AdminFinanzasController::class, 'movements'])
        ->name('movements');
      Route::get('/commissions', [AdminFinanzasController::class, 'commissions'])
        ->name('commissions');
      Route::get('/reports',     [AdminFinanzasController::class, 'reports'])
        ->name('reports');
    });
  });

  // ── Anfitrión ─────────────────────────────────────────────────────────────
  Route::middleware('role:host')->prefix('host')->name('host.')->group(function () {

    Route::get('/dashboard', [HostController::class, 'index'])
      ->name('dashboard');

    // Saldo
    Route::prefix('balance')->name('balance.')->group(function () {
      Route::get('/', [HostBalanceController::class, 'index'])
        ->name('index');
      Route::post('/request', [HostBalanceController::class, 'store'])
        ->name('store');
      Route::get('/voucher/{request}', [HostBalanceController::class, 'downloadVoucher'])
        ->name('voucher');
      Route::get('/history', [HostBalanceController::class, 'history'])
        ->name('history');
    });

    // Reportes del anfitrión
    Route::prefix('reports')->name('reports.')->group(function () {
      Route::get('/occupancy',   [HostReportesController::class, 'occupancy'])
        ->name('occupancy');
      Route::get('/performance', [HostReportesController::class, 'performance'])
        ->name('performance');
    });

    Route::prefix('rooms')->name('rooms.')->group(function () {
      Route::get('/', [HostRoomsController::class, 'index'])->name('index');
      Route::get('/new', [HostRoomsController::class, 'create'])->name('new');
      Route::post('/', [HostRoomsController::class, 'store'])->name('store');

      // Gestión de unidades individuales
      Route::get('/{roomType}/units', [HostRoomsController::class, 'units'])->name('units');
      Route::get('/unit/{room}/edit', [HostRoomsController::class, 'editUnit'])->name('units.edit');
      Route::post('/unit/{room}', [HostRoomsController::class, 'updateUnit'])->name('units.update');
      Route::post('/unit/{room}/images', [HostRoomsController::class, 'uploadImage'])->name('units.images.store');
      Route::delete('/unit/images/{image}', [HostRoomsController::class, 'destroyImage'])->name('units.images.destroy');

      Route::prefix('categories')->name('categories.')->group(function () {
        Route::get('/', [HostRoomsController::class, 'categories'])->name('index');
        Route::post('/', [HostRoomsController::class, 'storeCategory'])->name('store');
        Route::put('/{category}', [HostRoomsController::class, 'updateCategory'])->name('update');
        Route::patch('/{category}/toggle', [HostRoomsController::class, 'toggleCategory'])->name('toggle');
      });
    });

    Route::prefix('reviews')->name('reviews.')->group(function () {
      Route::get('/', [HostResenasController::class, 'recibidas'])
        ->name('recibidas');
    });

    Route::prefix('reservations')->name('reservations.')->group(function () {
      Route::get('/upcoming', [HostReservasController::class, 'upcoming'])->name('upcoming');
      Route::get('/active', [HostReservasController::class, 'active'])->name('active');
      Route::get('/history', [HostReservasController::class, 'history'])->name('history');
      Route::get('/cancelled', [HostReservasController::class, 'cancelled'])->name('cancelled');
      
      Route::post('/{reservation}/accept', [HostReservasController::class, 'accept'])->name('accept');
      Route::post('/{reservation}/reject', [HostReservasController::class, 'reject'])->name('reject');
      Route::post('/{reservation}/arrived', [HostReservasController::class, 'markArrived'])->name('arrived');
    });

    Route::prefix('profile')->name('profile.')->group(function () {
      Route::get('/', [HostProfileController::class, 'index'])->name('index');
      Route::put('/', [HostProfileController::class, 'update'])->name('update');
    });

    Route::prefix('properties')->name('properties.')->group(function () {
      Route::get('/', [HostPropertyController::class, 'index'])->name('index');       // Ver su propiedad (o formulario si no tiene)
      Route::post('/', [HostPropertyController::class, 'store'])->name('store');      // Registrar propiedad
      Route::get('/edit', [HostPropertyController::class, 'edit'])->name('edit');     // Editar
      Route::post('/update', [HostPropertyController::class, 'update'])->name('update');     // Guardar edición
    });
  });

  // ── Notificaciones (admin + host comparten rutas) ───────────────────────────
  Route::prefix('notifications')->name('notifications.')->group(function () {
    Route::get('/', [NotificationsController::class, 'index'])
      ->name('index');
    Route::post('/{notification}/mark-read', [NotificationsController::class, 'markRead'])
      ->name('mark-read');
    Route::post('/mark-all-read', [NotificationsController::class, 'markAllRead'])
      ->name('mark-all-read');
  });

  // ── Huésped (Guest) ────────────────────────────────────────────────────────
  Route::middleware('role:guest')->group(function () {
    Route::get('/reservations', [\App\Http\Controllers\Guest\GuestReservationsController::class, 'index'])->name('guest.reservations');
    Route::get('/reservations/{code}', [\App\Http\Controllers\Guest\GuestReservationsController::class, 'show'])->name('guest.reservations.show');
    Route::post('/reservations/{reservation}/arrived', [\App\Http\Controllers\Guest\GuestReservationsController::class, 'markArrived'])->name('guest.reservations.arrived');
    
    // Reseñas
    Route::post('/reviews', [\App\Http\Controllers\Guest\ReviewController::class, 'store'])->name('guest.reviews.store');
  });
});

// Update logout to redirect to home
Route::post('/logout', [App\Http\Controllers\Auth\AuthenticatedSessionController::class, 'destroy'])
  ->name('logout')->middleware('auth');
