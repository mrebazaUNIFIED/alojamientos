import React, { useState } from "react";
import { useForm, usePage } from "@inertiajs/react";
import {
    FiUser,
    FiMail,
    FiPhone,
    FiBriefcase,
    FiFileText,
    FiCreditCard,
    FiBell,
    FiSave,
    FiCheckCircle,
    FiShield,
} from "react-icons/fi";
import DashboardLayout from "@/Pages/DashboardLayout";

// Definición de colores KOVA-GO para Tailwind inline o extendidos
const colors = {
    darkBlue: "#1B365D",
    vibrantOrange: "#F16E22",
    mediumBlue: "#4A90E2",
    lightBlue: "#89CFF0",
};

const InputField = ({ label, icon: Icon, error, ...props }) => (
    <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
            {label}
        </label>
        <div className="relative">
            {Icon && (
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <Icon
                        style={{ color: colors.mediumBlue }}
                        className="text-sm"
                    />
                </div>
            )}
            <input
                className={`w-full border rounded-lg py-2 text-sm focus:outline-none transition
                    ${Icon ? "pl-9 pr-3" : "px-3"}
                    ${error ? "border-red-400" : "border-gray-300 focus:border-[#F16E22] focus:ring-1 focus:ring-[#F16E22]"}`}
                style={{ color: colors.darkBlue }}
                {...props}
            />
        </div>
        {error && <p className="text-red-500 text-xs mt-1">{error}</p>}
    </div>
);

const TextAreaField = ({ label, icon: Icon, error, ...props }) => (
    <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
            {label}
        </label>
        <textarea
            className={`w-full border rounded-lg px-3 py-2 text-sm focus:outline-none transition resize-none
                ${error ? "border-red-400" : "border-gray-300 focus:border-[#F16E22] focus:ring-1 focus:ring-[#F16E22]"}`}
            style={{ color: colors.darkBlue }}
            rows={3}
            {...props}
        />
        {error && <p className="text-red-500 text-xs mt-1">{error}</p>}
    </div>
);

const Toggle = ({ label, description, checked, onChange }) => (
    <div className="flex items-center justify-between py-3 border-b border-gray-100 last:border-0">
        <div>
            <p className="text-sm font-medium text-gray-700">{label}</p>
            {description && (
                <p className="text-xs text-gray-400 mt-0.5">{description}</p>
            )}
        </div>
        <button
            type="button"
            onClick={() => onChange(!checked)}
            className="relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none"
            style={{
                backgroundColor: checked ? colors.vibrantOrange : "#E5E7EB",
            }}
        >
            <span
                className={`inline-block h-4 w-4 transform rounded-full bg-white shadow transition-transform
                    ${checked ? "translate-x-6" : "translate-x-1"}`}
            />
        </button>
    </div>
);

const Section = ({ title, icon: Icon, children }) => (
    <div className="bg-white rounded-xl border border-gray-200 overflow-hidden shadow-sm">
        <div className="px-5 py-4 border-b border-gray-100 flex items-center gap-2 bg-gray-50/50">
            <Icon style={{ color: colors.darkBlue }} />
            <h2
                className="font-semibold text-sm"
                style={{ color: colors.darkBlue }}
            >
                {title}
            </h2>
        </div>
        <div className="p-5 space-y-4">{children}</div>
    </div>
);

export const Perfil = () => {
    const { user, profile } = usePage().props;
    const [saved, setSaved] = useState(false);

    const { data, setData, put, processing, errors } = useForm({
        name: user?.name ?? "",
        phone: user?.phone ?? "",
        business_name: profile?.business_name ?? "",
        ruc: profile?.ruc ?? "",
        bio: profile?.bio ?? "",
        bank_account: profile?.bank_account ?? "",
        notify_new_reservation: profile?.notify_new_reservation ?? true,
        notify_cancellation: profile?.notify_cancellation ?? true,
        notify_review: profile?.notify_review ?? true,
        notify_low_balance: profile?.notify_low_balance ?? false,
        low_balance_threshold: profile?.low_balance_threshold ?? 50,
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        put(route("host.profile.update"), {
            onSuccess: () => {
                setSaved(true);
                setTimeout(() => setSaved(false), 3000);
            },
        });
    };

    return (
        <div className="max-w-3xl mx-auto px-4 py-8">
            <div className="mb-6">
                <h1
                    className="text-2xl font-bold"
                    style={{ color: colors.darkBlue }}
                >
                    Mi Perfil
                </h1>
                <p className="text-sm text-gray-500 mt-1">
                    Administra tu información personal de KOVA-GO
                </p>
            </div>

            {/* Cuenta Verificada con Azul Medio */}
            {profile?.is_verified && (
                <div
                    className="mb-5 flex items-center gap-2 border rounded-lg px-4 py-2.5 text-sm"
                    style={{
                        backgroundColor: `${colors.lightBlue}20`,
                        borderColor: colors.lightBlue,
                        color: colors.darkBlue,
                    }}
                >
                    <FiShield style={{ color: colors.mediumBlue }} />
                    <span className="font-medium">Cuenta verificada</span>
                </div>
            )}

            {/* Flash success con Naranja */}
            {saved && (
                <div
                    className="mb-5 flex items-center gap-2 border rounded-lg px-4 py-2.5 text-sm"
                    style={{
                        backgroundColor: `${colors.vibrantOrange}10`,
                        borderColor: colors.vibrantOrange,
                        color: colors.vibrantOrange,
                    }}
                >
                    <FiCheckCircle />
                    <span>Cambios guardados exitosamente.</span>
                </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-5">
                <Section title="Datos personales" icon={FiUser}>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <InputField
                            label="Nombre completo"
                            icon={FiUser}
                            value={data.name}
                            onChange={(e) => setData("name", e.target.value)}
                            error={errors.name}
                        />
                        <InputField
                            label="Teléfono"
                            icon={FiPhone}
                            value={data.phone}
                            onChange={(e) => setData("phone", e.target.value)}
                            error={errors.phone}
                        />
                    </div>
                </Section>

                <Section title="Datos del negocio" icon={FiBriefcase}>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <InputField
                            label="Nombre del negocio"
                            icon={FiBriefcase}
                            value={data.business_name}
                            onChange={(e) =>
                                setData("business_name", e.target.value)
                            }
                            error={errors.business_name}
                        />
                        <InputField
                            label="RUC"
                            icon={FiFileText}
                            value={data.ruc}
                            onChange={(e) => setData("ruc", e.target.value)}
                            error={errors.ruc}
                            maxLength={11}
                        />
                    </div>
                    <TextAreaField
                        label="Biografía / Descripción"
                        value={data.bio}
                        onChange={(e) => setData("bio", e.target.value)}
                        error={errors.bio}
                    />
                </Section>

                <Section title="Notificaciones" icon={FiBell}>
                    <Toggle
                        label="Nueva reserva"
                        checked={data.notify_new_reservation}
                        onChange={(v) => setData("notify_new_reservation", v)}
                    />
                    <Toggle
                        label="Saldo bajo"
                        checked={data.notify_low_balance}
                        onChange={(v) => setData("notify_low_balance", v)}
                    />
                    {data.notify_low_balance && (
                        <InputField
                            label="Umbral de saldo bajo (S/)"
                            value={data.low_balance_threshold}
                            onChange={(e) =>
                                setData("low_balance_threshold", e.target.value)
                            }
                            type="number"
                        />
                    )}
                </Section>

                <div className="flex justify-end pt-2">
                    <button
                        type="submit"
                        disabled={processing}
                        className="flex items-center gap-2 text-white px-8 py-2.5 rounded-lg text-sm font-bold transition shadow-md hover:opacity-90 disabled:opacity-50"
                        style={{ backgroundColor: colors.vibrantOrange }}
                    >
                        <FiSave />
                        {processing ? "Guardando..." : "Guardar cambios"}
                    </button>
                </div>
            </form>
        </div>
    );
};

Perfil.layout = (page) => <DashboardLayout>{page}</DashboardLayout>;

export default Perfil;
