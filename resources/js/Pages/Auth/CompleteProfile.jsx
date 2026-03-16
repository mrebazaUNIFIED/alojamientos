import { Head, useForm } from "@inertiajs/react";

// Campos por rol
const GENDER_OPTIONS = [
    { value: "male", label: "Masculino" },
    { value: "female", label: "Femenino" },
    { value: "other", label: "Otro" },
    { value: "prefer_not", label: "Prefiero no decir" },
];

// ─── Input reutilizable ───────────────────────────────────────────────────────
function Field({ label, error, children }) {
    return (
        <div>
            <label className="block text-sm font-medium text-slate-700 mb-1.5">
                {label}
            </label>
            {children}
            {error && (
                <p className="mt-1.5 text-xs text-red-500 flex items-center gap-1">
                    <svg
                        className="w-3.5 h-3.5 shrink-0"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                    >
                        <path
                            fillRule="evenodd"
                            d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z"
                            clipRule="evenodd"
                        />
                    </svg>
                    {error}
                </p>
            )}
        </div>
    );
}

function Input({ hasError, ...props }) {
    return (
        <input
            {...props}
            className={`w-full px-4 py-3 rounded-xl text-sm text-slate-800 placeholder-slate-400
                border transition-all focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white
                ${hasError ? "border-red-400 bg-red-50" : "border-slate-200 bg-slate-50"}`}
        />
    );
}

// ─── Formulario Guest ─────────────────────────────────────────────────────────
function GuestForm({ email }) {
    const { data, setData, post, processing, errors } = useForm({
        name: "",
        phone: "",
        document_number: "",
        gender: "",
    });

    const submit = (e) => {
        e.preventDefault();
        post(route("profile.complete.store"));
    };

    return (
        <form onSubmit={submit} className="space-y-4">
            <Field label="Nombre completo" error={errors.name}>
                <Input
                    type="text"
                    placeholder="Juan Pérez"
                    value={data.name}
                    hasError={!!errors.name}
                    onChange={(e) => setData("name", e.target.value)}
                    autoFocus
                />
            </Field>

            <Field label="Teléfono / Celular" error={errors.phone}>
                <Input
                    type="tel"
                    placeholder="+51 999 999 999"
                    value={data.phone}
                    hasError={!!errors.phone}
                    onChange={(e) => setData("phone", e.target.value)}
                />
            </Field>

            <Field
                label="DNI / Documento de identidad"
                error={errors.document_number}
            >
                <Input
                    type="text"
                    placeholder="12345678"
                    value={data.document_number}
                    hasError={!!errors.document_number}
                    onChange={(e) => setData("document_number", e.target.value)}
                />
            </Field>

            <Field label="Género" error={errors.gender}>
                <select
                    value={data.gender}
                    onChange={(e) => setData("gender", e.target.value)}
                    className={`w-full px-4 py-3 rounded-xl text-sm text-slate-800 border transition-all
                        focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white
                        ${errors.gender ? "border-red-400 bg-red-50" : "border-slate-200 bg-slate-50"}`}
                >
                    <option value="">Selecciona una opción</option>
                    {GENDER_OPTIONS.map((o) => (
                        <option key={o.value} value={o.value}>
                            {o.label}
                        </option>
                    ))}
                </select>
            </Field>

            <SubmitButton
                processing={processing}
                label="Guardar y continuar →"
            />
        </form>
    );
}

// ─── Formulario Host ──────────────────────────────────────────────────────────
function HostForm({ email }) {
    const { data, setData, post, processing, errors } = useForm({
        name: "",
        phone: "",
        document_number: "",
        business_name: "",
        bank_account: "",
    });

    const submit = (e) => {
        e.preventDefault();
        post(route("profile.complete.store"));
    };

    return (
        <form onSubmit={submit} className="space-y-4">
            {/* Datos personales */}
            <p className="text-[11px] font-semibold uppercase tracking-widest text-slate-400">
                Datos personales
            </p>

            <Field label="Nombre completo" error={errors.name}>
                <Input
                    type="text"
                    placeholder="Juan Pérez"
                    value={data.name}
                    hasError={!!errors.name}
                    onChange={(e) => setData("name", e.target.value)}
                    autoFocus
                />
            </Field>

            <Field label="Teléfono / Celular" error={errors.phone}>
                <Input
                    type="tel"
                    placeholder="+51 999 999 999"
                    value={data.phone}
                    hasError={!!errors.phone}
                    onChange={(e) => setData("phone", e.target.value)}
                />
            </Field>

            <Field
                label="DNI / Documento de identidad"
                error={errors.document_number}
            >
                <Input
                    type="text"
                    placeholder="12345678"
                    value={data.document_number}
                    hasError={!!errors.document_number}
                    onChange={(e) => setData("document_number", e.target.value)}
                />
            </Field>

            {/* Datos del negocio */}
            <p className="text-[11px] font-semibold uppercase tracking-widest text-slate-400 pt-2">
                Datos del negocio
            </p>

            <Field
                label="Nombre del negocio / Hotel"
                error={errors.business_name}
            >
                <Input
                    type="text"
                    placeholder="Hotel Los Jardines"
                    value={data.business_name}
                    hasError={!!errors.business_name}
                    onChange={(e) => setData("business_name", e.target.value)}
                />
            </Field>

            <Field
                label="Número de cuenta bancaria"
                error={errors.bank_account}
            >
                <Input
                    type="text"
                    placeholder="BCP 123-456789-0-12"
                    value={data.bank_account}
                    hasError={!!errors.bank_account}
                    onChange={(e) => setData("bank_account", e.target.value)}
                />
                <p className="mt-1 text-xs text-slate-400">
                    Se usará para procesar recargas de saldo.
                </p>
            </Field>

            <SubmitButton
                processing={processing}
                label="Guardar y acceder al panel →"
            />
        </form>
    );
}

// ─── Botón submit ─────────────────────────────────────────────────────────────
function SubmitButton({ processing, label }) {
    return (
        <button
            type="submit"
            disabled={processing}
            className="w-full py-3 px-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white
                       font-semibold rounded-xl text-sm transition-all mt-2
                       hover:shadow-lg hover:shadow-blue-200 hover:-translate-y-0.5
                       disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
        >
            {processing ? "Guardando..." : label}
        </button>
    );
}

// ─── Página principal ─────────────────────────────────────────────────────────
export default function CompleteProfile({ role, email }) {
    const isHost = role === "host";

    return (
        // Layout propio sin GuestLayout para tener más espacio
        <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 flex items-center justify-center p-4">
            <div className="w-full max-w-md">
                <div className="bg-white rounded-2xl shadow-xl border border-slate-200/60 overflow-hidden">
                    {/* Header */}
                    <div
                        className={`px-8 py-7 text-center
                        ${
                            isHost
                                ? "bg-gradient-to-r from-amber-500 to-orange-500"
                                : "bg-gradient-to-r from-blue-600 to-purple-600"
                        }`}
                    >
                        <div className="w-12 h-12 bg-white/20 rounded-2xl flex items-center justify-center mx-auto mb-3">
                            <svg
                                className="w-6 h-6 text-white"
                                fill="none"
                                viewBox="0 0 24 24"
                                stroke="currentColor"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={2}
                                    d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                                />
                            </svg>
                        </div>
                        <h1 className="text-xl font-bold text-white">
                            {isHost
                                ? "¡Bienvenido, Anfitrión!"
                                : "¡Bienvenido a Urban Stay!"}
                        </h1>
                        <p className="text-white/80 text-sm mt-1">
                            Completa tu perfil para continuar
                        </p>
                        <p className="text-white/60 text-xs mt-0.5 break-all">
                            {email}
                        </p>
                    </div>

                    {/* Body */}
                    <div className="px-8 py-7">
                        <p className="text-slate-500 text-sm mb-5">
                            {isHost
                                ? "Necesitamos algunos datos para activar tu cuenta de anfitrión y gestionar tus propiedades."
                                : "Solo necesitamos unos datos básicos para personalizar tu experiencia."}
                        </p>

                        {isHost ? (
                            <HostForm email={email} />
                        ) : (
                            <GuestForm email={email} />
                        )}
                    </div>
                </div>

                <p className="text-center text-xs text-slate-400 mt-4">
                    © {new Date().getFullYear()} Urban Stay · Lima, Perú
                </p>
            </div>
        </div>
    );
}
