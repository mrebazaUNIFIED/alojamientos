import { useEffect, useState } from 'react';
import GuestLayout from '@/Layouts/GuestLayout';
import { Head, Link, useForm } from '@inertiajs/react';
import { Eye, EyeOff } from 'lucide-react';

export default function Register() {
    const [showPassword, setShowPassword] = useState(false);
    const [showPasswordConfirm, setShowPasswordConfirm] = useState(false);
    const { data, setData, post, processing, errors, reset } = useForm({
        name: '',
        email: '',
        password: '',
        password_confirmation: '',
    });

    useEffect(() => {
        return () => {
            reset('password', 'password_confirmation');
        };
    }, []);

    const submit = (e) => {
        e.preventDefault();
        post(route('register'));
    };

    return (
        <GuestLayout>
            <Head title="Registro" />

            <div className="w-full">
                {/* Ícono decorativo - User Plus style from OTP aesthetic */}
                <div className="flex items-center gap-4 mb-8">
                    <div className="flex-1 h-px bg-gradient-to-r from-transparent to-brand-sky/40" />
                    <div className="w-14 h-14 rounded-2xl bg-brand-navy flex items-center justify-center shadow-lg transform -rotate-3">
                        <svg
                            className="w-7 h-7 text-brand-sky"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={1.5}
                                d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z"
                            />
                        </svg>
                    </div>
                    <div className="flex-1 h-px bg-gradient-to-l from-transparent to-brand-sky/40" />
                </div>

                {/* Título y subtítulo */}
                <div className="mb-8 text-center md:text-left">
                    <h2 className="text-3xl font-extrabold text-brand-heading mb-2 tracking-tight">
                        Únete a <span className="text-brand-orange">KOVA</span>
                    </h2>
                    <p className="text-brand-body text-sm leading-relaxed">
                        Crea una cuenta para empezar a gestionar tus{" "}
                        <span className="text-brand-cyan font-bold">
                            experiencias
                        </span>.
                    </p>
                </div>

                <form onSubmit={submit} className="space-y-5">
                    {/* Name field */}
                    <div className="relative">
                        <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-8 bg-brand-cyan rounded-r-full" />
                        <div className="pl-5">
                            <label
                                htmlFor="name"
                                className="block text-[10px] font-bold text-brand-navy/50 uppercase tracking-[0.2em] mb-1.5"
                            >
                                Nombre Completo
                            </label>
                            <input
                                id="name"
                                type="text"
                                value={data.name}
                                placeholder="Ej. Juan Pérez"
                                onChange={(e) => setData('name', e.target.value)}
                                required
                                className={`w-full px-4 py-3 rounded-xl text-sm text-brand-body placeholder-brand-body/30
                                    border transition-all duration-300 focus:outline-none focus:ring-4 focus:ring-brand-sky/10
                                    ${errors.name ? "border-red-300 bg-red-50" : "border-brand-border bg-white hover:border-brand-sky/50"}`}
                            />
                            {errors.name && (
                                <p className="mt-1.5 text-xs text-red-600 font-medium">{errors.name}</p>
                            )}
                        </div>
                    </div>

                    {/* Email field */}
                    <div className="relative">
                        <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-8 bg-brand-navy rounded-r-full" />
                        <div className="pl-5">
                            <label
                                htmlFor="email"
                                className="block text-[10px] font-bold text-brand-navy/50 uppercase tracking-[0.2em] mb-1.5"
                            >
                                Correo Electrónico
                            </label>
                            <input
                                id="email"
                                type="email"
                                value={data.email}
                                placeholder="tu@correo.com"
                                onChange={(e) => setData('email', e.target.value)}
                                required
                                className={`w-full px-4 py-3 rounded-xl text-sm text-brand-body placeholder-brand-body/30
                                    border transition-all duration-300 focus:outline-none focus:ring-4 focus:ring-brand-sky/10
                                    ${errors.email ? "border-red-300 bg-red-50" : "border-brand-border bg-white hover:border-brand-sky/50"}`}
                            />
                            {errors.email && (
                                <p className="mt-1.5 text-xs text-red-600 font-medium">{errors.email}</p>
                            )}
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {/* Password field */}
                        <div className="relative">
                            <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-8 bg-brand-orange rounded-r-full" />
                            <div className="pl-5">
                                <label
                                    htmlFor="password"
                                    className="block text-[10px] font-bold text-brand-navy/50 uppercase tracking-[0.2em] mb-1.5"
                                >
                                    Contraseña
                                </label>
                                <div className="relative">
                                    <input
                                        id="password"
                                        type={showPassword ? "text" : "password"}
                                        value={data.password}
                                        placeholder="••••••••"
                                        onChange={(e) => setData('password', e.target.value)}
                                        required
                                        className={`w-full px-4 py-3 rounded-xl text-sm text-brand-body placeholder-brand-body/30
                                            border transition-all duration-300 focus:outline-none focus:ring-4 focus:ring-brand-sky/10 pr-10
                                            ${errors.password ? "border-red-300 bg-red-50" : "border-brand-border bg-white hover:border-brand-sky/50"}`}
                                    />
                                    <button
                                        type="button"
                                        onClick={() => setShowPassword(!showPassword)}
                                        className="absolute right-3 top-1/2 -translate-y-1/2 text-brand-navy/30 hover:text-brand-orange transition-colors"
                                    >
                                        {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                                    </button>
                                </div>
                                {errors.password && (
                                    <p className="mt-1.5 text-xs text-red-600 font-medium">{errors.password}</p>
                                )}
                            </div>
                        </div>

                        {/* Confirm Password field */}
                        <div className="relative">
                            <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-8 bg-brand-orange/50 rounded-r-full" />
                            <div className="pl-5">
                                <label
                                    htmlFor="password_confirmation"
                                    className="block text-[10px] font-bold text-brand-navy/50 uppercase tracking-[0.2em] mb-1.5"
                                >
                                    Confirmar
                                </label>
                                <div className="relative">
                                    <input
                                        id="password_confirmation"
                                        type={showPasswordConfirm ? "text" : "password"}
                                        value={data.password_confirmation}
                                        placeholder="••••••••"
                                        onChange={(e) => setData('password_confirmation', e.target.value)}
                                        required
                                        className={`w-full px-4 py-3 rounded-xl text-sm text-brand-body placeholder-brand-body/30
                                            border transition-all duration-300 focus:outline-none focus:ring-4 focus:ring-brand-sky/10 pr-10
                                            ${errors.password_confirmation ? "border-red-300 bg-red-50" : "border-brand-border bg-white hover:border-brand-sky/50"}`}
                                    />
                                    <button
                                        type="button"
                                        onClick={() => setShowPasswordConfirm(!showPasswordConfirm)}
                                        className="absolute right-3 top-1/2 -translate-y-1/2 text-brand-navy/30 hover:text-brand-orange transition-colors"
                                    >
                                        {showPasswordConfirm ? <EyeOff size={16} /> : <Eye size={16} />}
                                    </button>
                                </div>
                                {errors.password_confirmation && (
                                    <p className="mt-1.5 text-xs text-red-600 font-medium">{errors.password_confirmation}</p>
                                )}
                            </div>
                        </div>
                    </div>

                    {/* Submit Button */}
                    <button
                        type="submit"
                        disabled={processing}
                        className="relative w-full py-4 px-6 bg-brand-orange text-white
                                   font-bold rounded-2xl text-sm transition-all shadow-lg shadow-brand-orange/20
                                   hover:bg-orange-600 hover:-translate-y-1 active:scale-95
                                   disabled:opacity-50 disabled:pointer-events-none mt-4"
                    >
                        {processing ? (
                            <span className="flex items-center justify-center gap-2">
                                <svg className="w-5 h-5 animate-spin" fill="none" viewBox="0 0 24 24">
                                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z" />
                                </svg>
                                REGISTRANDO...
                            </span>
                        ) : (
                            <span className="flex items-center justify-center gap-3">
                                CREAR MI CUENTA
                                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 4v16m8-8H4" />
                                </svg>
                            </span>
                        )}
                    </button>
                    
                    <div className="text-center pt-4">
                        <p className="text-xs text-brand-body/60">
                            ¿Ya tienes una cuenta?{" "}
                            <Link href={route('login')} className="text-brand-orange font-bold hover:underline">
                                Inicia sesión aquí
                            </Link>
                        </p>
                    </div>
                </form>

                {/* Footer */}
                <div className="mt-10 pt-6 border-t border-brand-border flex flex-col items-center gap-2">
                    <p className="text-[11px] text-brand-body/40 font-bold uppercase tracking-widest">
                        KOVA<span className="text-brand-orange">-GO</span> Platform
                    </p>
                </div>
            </div>
        </GuestLayout>
    );
}
