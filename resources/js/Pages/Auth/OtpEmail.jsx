import { Head, useForm } from "@inertiajs/react";
import GuestLayout from "@/Layouts/GuestLayout";

export default function OtpEmail({ status }) {
    const { data, setData, post, processing, errors } = useForm({
        email: "",
    });

    const submit = (e) => {
        e.preventDefault();
        post(route("otp.send"));
    };

    return (
        <GuestLayout>
            <Head title="Ingresar" />

            <div className="w-full">
                {/* Ícono decorativo con los nuevos azules */}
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
                                d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                            />
                        </svg>
                    </div>
                    <div className="flex-1 h-px bg-gradient-to-l from-transparent to-brand-cyan/40" />
                </div>

                {/* Título y subtítulo con brand-heading */}
                <div className="mb-8 text-center md:text-left">
                    <h2 className="text-3xl font-extrabold text-brand-heading mb-2 tracking-tight">
                        Acceso <span className="text-brand-orange">GO</span>
                    </h2>
                    <p className="text-brand-body text-sm leading-relaxed">
                        Te enviaremos un código de{" "}
                        <span className="text-brand-sky font-bold">
                            6 dígitos
                        </span>{" "}
                        para validar tu identidad.
                    </p>
                </div>

                {/* Status estilo Kova-Go */}
                {status && (
                    <div className="mb-6 p-4 bg-brand-surface border border-brand-sky/20 rounded-xl text-brand-navy text-sm flex items-center gap-3 animate-pulse">
                        <div className="w-2 h-2 rounded-full bg-brand-sky" />
                        {status}
                    </div>
                )}

                <form onSubmit={submit} className="space-y-6">
                    {/* Email field con indicador lateral Navy */}
                    <div className="relative">
                        <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-8 bg-brand-navy rounded-r-full" />
                        <div className="pl-5">
                            <label
                                htmlFor="email"
                                className="block text-[10px] font-bold text-brand-navy/50 uppercase tracking-[0.2em] mb-2"
                            >
                                Correo electrónico de reserva
                            </label>
                            <input
                                id="email"
                                type="email"
                                name="email"
                                value={data.email}
                                placeholder="tu@correo.com"
                                autoFocus
                                autoComplete="email"
                                onChange={(e) =>
                                    setData("email", e.target.value)
                                }
                                className={`w-full px-4 py-3.5 rounded-xl text-sm text-brand-body placeholder-brand-body/30
                                    border transition-all duration-300 focus:outline-none focus:ring-4 focus:ring-brand-sky/10
                                    ${errors.email
                                        ? "border-red-300 bg-red-50"
                                        : "border-brand-border bg-white hover:border-brand-sky/50"
                                    }`}
                            />
                            {errors.email && (
                                <p className="mt-2 text-xs text-red-600 font-medium flex items-center gap-1">
                                    <span className="w-1 h-1 rounded-full bg-red-600" />
                                    {errors.email}
                                </p>
                            )}
                        </div>
                    </div>

                    {/* Info chips con colores de acento */}
                    <div className="grid grid-cols-3 gap-2">
                        {["Sin Claves", "Encriptado", "Instantáneo"].map(
                            (label) => (
                                <div
                                    key={label}
                                    className="text-[10px] text-center py-2 px-1 rounded-lg bg-brand-surface text-brand-navy/60 border border-brand-border font-bold uppercase tracking-tighter"
                                >
                                    {label}
                                </div>
                            ),
                        )}
                    </div>

                    {/* Submit Button - El color de acción naranja */}
                    <button
                        type="submit"
                        disabled={processing}
                        className="relative w-full py-4 px-6 bg-brand-orange text-white
                                   font-bold rounded-2xl text-sm transition-all shadow-lg shadow-brand-orange/20
                                   hover:bg-orange-600 hover:-translate-y-1 active:scale-95
                                   disabled:opacity-50 disabled:pointer-events-none"
                    >
                        <span className="relative flex items-center justify-center gap-3">
                            {processing ? (
                                <svg
                                    className="w-5 h-5 animate-spin text-white"
                                    fill="none"
                                    viewBox="0 0 24 24"
                                >
                                    <circle
                                        className="opacity-25"
                                        cx="12"
                                        cy="12"
                                        r="10"
                                        stroke="currentColor"
                                        strokeWidth="4"
                                    />
                                    <path
                                        className="opacity-75"
                                        fill="currentColor"
                                        d="M4 12a8 8 0 018-8v8H4z"
                                    />
                                </svg>
                            ) : (
                                <>
                                    OBTENER MI CÓDIGO
                                    <svg
                                        className="w-4 h-4"
                                        fill="none"
                                        viewBox="0 0 24 24"
                                        stroke="currentColor"
                                    >
                                        <path
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            strokeWidth={2.5}
                                            d="M14 5l7 7m0 0l-7 7m7-7H3"
                                        />
                                    </svg>
                                </>
                            )}
                        </span>
                    </button>
                </form>

                {/* Footer Kova-Go */}
                <div className="mt-10 pt-6 border-t border-brand-border flex flex-col items-center gap-2">
                    <p className="text-[11px] text-brand-body/40 font-bold uppercase tracking-widest">
                        KOVA<span className="text-brand-orange">-GO</span>{" "}
                        Platform
                    </p>
                    <div className="flex gap-4">
                        <div className="w-1.5 h-1.5 rounded-full bg-brand-cyan/30" />
                        <div className="w-1.5 h-1.5 rounded-full bg-brand-sky/30" />
                        <div className="w-1.5 h-1.5 rounded-full bg-brand-orange/30" />
                    </div>
                </div>
            </div>
        </GuestLayout>
    );
}
