import { useEffect, useState } from 'react';
import GuestLayout from '@/Layouts/GuestLayout';
import { Head, Link, useForm } from '@inertiajs/react';
import { Eye, EyeOff } from 'lucide-react';

export default function Login({ status, canResetPassword }) {
    const [showPassword, setShowPassword] = useState(false);
    const { data, setData, post, processing, errors, reset } = useForm({
        email: '',
        password: '',
        remember: false,
    });

    useEffect(() => {
        return () => {
            reset('password');
        };
    }, []);

    const submit = (e) => {
        e.preventDefault();
        post(route('login'));
    };

    return (
        <GuestLayout>
            <Head title="Ingresar" />

            <div className="w-full">
                {/* Ícono decorativo - Shield style from OTP */}
                <div className="flex items-center gap-4 mb-8">
                    <div className="flex-1 h-px bg-gradient-to-r from-transparent to-brand-cyan/40" />
                    <div className="w-14 h-14 rounded-2xl bg-brand-navy flex items-center justify-center shadow-lg transform rotate-3">
                        <svg
                            className="w-7 h-7 text-brand-cyan"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={1.5}
                                d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
                            />
                        </svg>
                    </div>
                    <div className="flex-1 h-px bg-gradient-to-l from-transparent to-brand-cyan/40" />
                </div>

                {/* Título y subtítulo */}
                <div className="mb-8 text-center md:text-left">
                    <h2 className="text-3xl font-extrabold text-brand-heading mb-2 tracking-tight">
                        Acceso <span className="text-brand-orange">KOVA</span>
                    </h2>
                    <p className="text-brand-body text-sm leading-relaxed">
                        Ingresa tus credenciales para administrar tus{" "}
                        <span className="text-brand-sky font-bold">
                            alojamientos
                        </span>.
                    </p>
                </div>

                {status && (
                    <div className="mb-6 p-4 bg-brand-surface border border-brand-sky/20 rounded-xl text-brand-navy text-sm flex items-center gap-3">
                        <div className="w-2 h-2 rounded-full bg-brand-sky" />
                        {status}
                    </div>
                )}

                <form onSubmit={submit} className="space-y-6">
                    {/* Email field */}
                    <div className="relative">
                        <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-10 bg-brand-navy rounded-r-full" />
                        <div className="pl-5">
                            <label
                                htmlFor="email"
                                className="block text-[10px] font-bold text-brand-navy/50 uppercase tracking-[0.2em] mb-2"
                            >
                                Correo Electrónico
                            </label>
                            <input
                                id="email"
                                type="email"
                                value={data.email}
                                placeholder="tu@correo.com"
                                onChange={(e) => setData('email', e.target.value)}
                                className={`w-full px-4 py-3.5 rounded-xl text-sm text-brand-body placeholder-brand-body/30
                                    border transition-all duration-300 focus:outline-none focus:ring-4 focus:ring-brand-sky/10
                                    ${errors.email ? "border-red-300 bg-red-50" : "border-brand-border bg-white hover:border-brand-sky/50"}`}
                            />
                            {errors.email && (
                                <p className="mt-2 text-xs text-red-600 font-medium">{errors.email}</p>
                            )}
                        </div>
                    </div>

                    {/* Password field */}
                    <div className="relative">
                        <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-10 bg-brand-orange rounded-r-full" />
                        <div className="pl-5">
                            <label
                                htmlFor="password"
                                className="block text-[10px] font-bold text-brand-navy/50 uppercase tracking-[0.2em] mb-2"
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
                                    className={`w-full px-4 py-3.5 rounded-xl text-sm text-brand-body placeholder-brand-body/30
                                        border transition-all duration-300 focus:outline-none focus:ring-4 focus:ring-brand-sky/10 pr-12
                                        ${errors.password ? "border-red-300 bg-red-50" : "border-brand-border bg-white hover:border-brand-sky/50"}`}
                                />
                                <button
                                    type="button"
                                    onClick={() => setShowPassword(!showPassword)}
                                    className="absolute right-3 top-1/2 -translate-y-1/2 text-brand-navy/30 hover:text-brand-orange transition-colors"
                                >
                                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                                </button>
                            </div>
                            {errors.password && (
                                <p className="mt-2 text-xs text-red-600 font-medium">{errors.password}</p>
                            )}
                        </div>
                    </div>

                    <div className="flex items-center justify-between">
                        <label className="flex items-center cursor-pointer group">
                            <input
                                type="checkbox"
                                checked={data.remember}
                                onChange={(e) => setData('remember', e.target.checked)}
                                className="w-4 h-4 rounded border-brand-border text-brand-orange focus:ring-brand-orange"
                            />
                            <span className="ms-2 text-xs font-bold text-brand-navy/60 group-hover:text-brand-navy transition-colors">Recordarme</span>
                        </label>

                        {canResetPassword && (
                            <Link
                                href={route('password.request')}
                                className="text-xs font-bold text-brand-sky hover:text-brand-navy transition-colors uppercase tracking-wider"
                            >
                                ¿Olvidaste tu clave?
                            </Link>
                        )}
                    </div>

                    {/* Info chips */}
                    <div className="grid grid-cols-3 gap-2">
                        {["Protegido", "Encriptado", "Seguro"].map((label) => (
                            <div key={label} className="text-[10px] text-center py-2 px-1 rounded-lg bg-brand-surface text-brand-navy/60 border border-brand-border font-bold uppercase tracking-tighter">
                                {label}
                            </div>
                        ))}
                    </div>

                    {/* Submit Button */}
                    <button
                        type="submit"
                        disabled={processing}
                        className="relative w-full py-4 px-6 bg-brand-orange text-white
                                   font-bold rounded-2xl text-sm transition-all shadow-lg shadow-brand-orange/20
                                   hover:bg-orange-600 hover:-translate-y-1 active:scale-95
                                   disabled:opacity-50 disabled:pointer-events-none"
                    >
                        {processing ? (
                            <span className="flex items-center justify-center gap-2">
                                <svg className="w-5 h-5 animate-spin" fill="none" viewBox="0 0 24 24">
                                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z" />
                                </svg>
                                INGRESANDO...
                            </span>
                        ) : (
                            <span className="flex items-center justify-center gap-3">
                                INICIAR SESIÓN
                                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                                </svg>
                            </span>
                        )}
                    </button>
                    
                    <div className="text-center">
                        <p className="text-xs text-brand-body/60">
                            ¿Aún no tienes cuenta?{" "}
                            <Link href={route('register')} className="text-brand-orange font-bold hover:underline">
                                Regístrate aquí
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
