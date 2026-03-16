import { useRef, useState } from "react";
import { Head, useForm, router } from "@inertiajs/react";
import GuestLayout from "@/Layouts/GuestLayout";

export default function OtpVerify({ email, status }) {
    const [digits, setDigits] = useState(["", "", "", "", "", ""]);
    const inputRefs = useRef([]);

    const { data, setData, post, processing, errors } = useForm({ code: "" });

    // ─── Manejo de inputs individuales ───────────────────────────────────────

    const handleChange = (index, value) => {
        const clean = value.replace(/\D/g, "").slice(-1);
        const newDigits = [...digits];
        newDigits[index] = clean;
        setDigits(newDigits);

        const code = newDigits.join("");
        setData("code", code);

        if (clean && index < 5) {
            inputRefs.current[index + 1]?.focus();
        }
    };

    const handleKeyDown = (index, e) => {
        if (e.key === "Backspace" && !digits[index] && index > 0) {
            inputRefs.current[index - 1]?.focus();
        }
    };

    const handlePaste = (e) => {
        e.preventDefault();
        const pasted = e.clipboardData
            .getData("text")
            .replace(/\D/g / g, "")
            .slice(0, 6);
        const newDigits = ["", "", "", "", "", ""];
        pasted.split("").forEach((char, i) => {
            newDigits[i] = char;
        });
        setDigits(newDigits);
        setData("code", pasted);
        const nextIdx = Math.min(pasted.length, 5);
        inputRefs.current[nextIdx]?.focus();
    };

    // ─── Submit ───────────────────────────────────────────────────────────────

    const submit = (e) => {
        e.preventDefault();
        post(route("otp.verify"));
    };

    const resend = (e) => {
        e.preventDefault();
        router.post(route("otp.resend"));
    };

    const filledCount = digits.filter((d) => d !== "").length;

    return (
        <GuestLayout>
            <Head title="Verificar código" />

            <div className="w-full">
                {/* Ícono decorativo con escudo de seguridad en Navy/Sky */}
                <div className="flex items-center gap-4 mb-8">
                    <div className="flex-1 h-px bg-gradient-to-r from-transparent to-brand-sky/30" />
                    <div className="w-14 h-14 rounded-2xl bg-brand-navy flex items-center justify-center shadow-lg shadow-brand-navy/20">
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
                                d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
                            />
                        </svg>
                    </div>
                    <div className="flex-1 h-px bg-gradient-to-l from-transparent to-brand-sky/30" />
                </div>

                {/* Título y subtítulo */}
                <div className="mb-8 text-center md:text-left">
                    <h2 className="text-3xl font-extrabold text-brand-heading mb-2 tracking-tight">
                        Casi listo{" "}
                        <span className="text-brand-orange">...</span>
                    </h2>
                    <p className="text-brand-body text-sm leading-relaxed">
                        Ingresa el código de seguridad que expira en{" "}
                        <span className="text-brand-navy font-bold">
                            5 minutos
                        </span>
                        .
                    </p>
                </div>

                {/* Status informativo */}
                {status && (
                    <div className="mb-6 p-4 bg-brand-surface border border-brand-sky/20 rounded-xl text-brand-navy text-sm flex items-center gap-3">
                        <div className="w-2 h-2 rounded-full bg-brand-sky animate-ping" />
                        {status}
                    </div>
                )}

                {/* Información del envío con brand-navy de fondo suave */}
                <div className="bg-brand-surface/50 rounded-2xl p-4 mb-8 border border-brand-border/50">
                    <p className="text-[10px] font-bold text-brand-navy/40 uppercase tracking-widest mb-2">
                        Verificando acceso para
                    </p>
                    <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-white flex items-center justify-center border border-brand-border">
                            <svg
                                className="w-4 h-4 text-brand-orange"
                                fill="none"
                                viewBox="0 0 24 24"
                                stroke="currentColor"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={2}
                                    d="M16 12a4 4 0 10-8 0 4 4 0 008 0zm0 0v1.5a2.5 2.5 0 005 0V12a9 9 0 10-9 9m4.5-1.206a8.959 8.959 0 01-4.5 1.206"
                                />
                            </svg>
                        </div>
                        <span className="text-sm font-bold text-brand-heading truncate">
                            {email}
                        </span>
                    </div>
                </div>

                <form onSubmit={submit} className="space-y-6">
                    <div>
                        <div className="flex items-center justify-between mb-4">
                            <label className="text-[10px] font-bold text-brand-navy/50 uppercase tracking-[0.2em]">
                                Código OTP
                            </label>
                            <span className="text-[10px] font-bold text-brand-orange tabular-nums bg-brand-orange/10 px-2 py-0.5 rounded-full">
                                {filledCount} / 6
                            </span>
                        </div>

                        {/* Barra de progreso con el naranja de KOVA-GO */}
                        <div className="h-1 bg-brand-border rounded-full mb-6 overflow-hidden">
                            <div
                                className="h-full bg-brand-orange rounded-full transition-all duration-500 ease-out"
                                style={{ width: `${(filledCount / 6) * 100}%` }}
                            />
                        </div>

                        {/* Inputs OTP estilizados */}
                        <div
                            className="flex gap-2 sm:gap-3 justify-between"
                            onPaste={handlePaste}
                        >
                            {digits.map((digit, index) => (
                                <input
                                    key={index}
                                    ref={(el) =>
                                        (inputRefs.current[index] = el)
                                    }
                                    type="text"
                                    inputMode="numeric"
                                    maxLength={1}
                                    value={digit}
                                    autoFocus={index === 0}
                                    onChange={(e) =>
                                        handleChange(index, e.target.value)
                                    }
                                    onKeyDown={(e) => handleKeyDown(index, e)}
                                    className={`w-11 h-14 sm:w-12 sm:h-16 text-center text-xl font-black rounded-xl border-2
                                        transition-all duration-200 focus:outline-none focus:ring-4
                                        ${
                                            errors.code
                                                ? "border-red-300 bg-red-50 focus:ring-red-100 text-red-600"
                                                : digit
                                                  ? "border-brand-sky bg-white text-brand-navy shadow-md shadow-brand-sky/10"
                                                  : "border-brand-border bg-brand-surface focus:border-brand-sky focus:ring-brand-sky/10 focus:bg-white text-brand-navy"
                                        }`}
                                />
                            ))}
                        </div>

                        {errors.code && (
                            <p className="mt-3 text-xs text-red-600 font-medium flex items-center gap-2">
                                <span className="w-1.5 h-1.5 rounded-full bg-red-600" />
                                {errors.code}
                            </p>
                        )}
                    </div>

                    {/* Botón de Submit Naranja */}
                    <button
                        type="submit"
                        disabled={processing || data.code.length < 6}
                        className="relative w-full py-4 px-6 bg-brand-orange text-white
                                   font-bold rounded-2xl text-sm transition-all shadow-lg shadow-brand-orange/20
                                   hover:bg-orange-600 hover:-translate-y-1 active:scale-95
                                   disabled:opacity-40 disabled:grayscale disabled:pointer-events-none"
                    >
                        <span className="relative flex items-center justify-center gap-3">
                            {processing ? (
                                <svg
                                    className="w-5 h-5 animate-spin"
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
                                    VERIFICAR Y ENTRAR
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
                                            d="M5 13l4 4L19 7"
                                        />
                                    </svg>
                                </>
                            )}
                        </span>
                    </button>
                </form>

                {/* Acciones secundarias */}
                <div className="mt-8 text-center">
                    <p className="text-xs text-brand-body/60 mb-3">
                        ¿No recibiste nada? Revisa tu carpeta de spam.
                    </p>
                    <div className="flex items-center justify-center gap-6">
                        <button
                            onClick={resend}
                            className="text-brand-sky text-xs font-bold uppercase tracking-widest hover:text-brand-navy transition-colors"
                        >
                            Reenviar Código
                        </button>
                        <div className="w-1 h-1 rounded-full bg-brand-border" />
                        <a
                            href={route("login")}
                            className="text-brand-body/40 text-xs font-bold uppercase tracking-widest hover:text-brand-orange transition-colors"
                        >
                            Cambiar Correo
                        </a>
                    </div>
                </div>

                {/* Footer KOVA-GO */}
                <div className="mt-10 pt-6 border-t border-brand-border flex items-center justify-between">
                    <span className="text-[10px] text-brand-body/30 font-bold uppercase tracking-widest">
                        KOVA-GO Platform
                    </span>
                    <span className="text-[10px] text-brand-body/30 font-bold">
                        {new Date().getFullYear()}
                    </span>
                </div>
            </div>
        </GuestLayout>
    );
}
