import React from "react";
import DashboardLayout from "@/Pages/DashboardLayout";
import { Head, useForm, usePage } from "@inertiajs/react";
import {
    Save,
    Globe,
    Headphones,
    AlertTriangle,
    RefreshCcw,
    CheckCircle,
} from "lucide-react";

const SectionCard = ({
    icon: Icon,
    iconBg = "#132B45",
    title,
    subtitle,
    children,
}) => (
    <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-sm border border-gray-100">
        <div className="flex items-center gap-3 mb-6">
            <div
                className="p-2.5 rounded-2xl"
                style={{ backgroundColor: iconBg }}
            >
                <Icon size={20} color="#C9A24D" />
            </div>
            <div>
                <h2 className="text-lg font-bold" style={{ color: "#0B1F33" }}>
                    {title}
                </h2>
                {subtitle && (
                    <p
                        className="text-xs mt-0.5"
                        style={{ color: "#2A2A2A", opacity: 0.5 }}
                    >
                        {subtitle}
                    </p>
                )}
            </div>
        </div>
        {children}
    </div>
);

const Field = ({ label, error, children }) => (
    <div className="space-y-1.5">
        <label
            className="text-sm font-semibold ml-1"
            style={{ color: "#0B1F33" }}
        >
            {label}
        </label>
        {children}
        {error && (
            <p className="text-red-500 text-[11px] font-medium ml-1">{error}</p>
        )}
    </div>
);

const inputClass =
    "w-full px-4 py-2.5 bg-gray-50 rounded-xl text-sm outline-none transition-all";
const inputStyle = { border: "1.5px solid #e5e7eb" };
const onFocus = (e) => {
    e.target.style.border = "1.5px solid #C9A24D";
    e.target.style.backgroundColor = "#fff";
};
const onBlur = (e) => {
    e.target.style.border = "1.5px solid #e5e7eb";
    e.target.style.backgroundColor = "#f9fafb";
};

export default function GeneralConfig({ settings }) {
    const { flash } = usePage().props;

    const { data, setData, put, processing, errors } = useForm({
        platform_name: settings.platform_name,
        support_email: settings.support_email,
        support_phone: settings.support_phone,
        currency: settings.currency,
        country: settings.country,
        maintenance_mode: settings.maintenance_mode,
        maintenance_message: settings.maintenance_message,
    });

    const submit = (e) => {
        e.preventDefault();
        put(route("admin.settings.general.update"));
    };

    return (
        <div className="max-w-4xl mx-auto p-4 sm:p-8 min-h-screen">
            <Head title="Configuración General" />

            <div className="mb-8">
                <h1
                    className="text-3xl font-extrabold tracking-tight"
                    style={{ color: "#0B1F33" }}
                >
                    Configuración General{" "}
                    <span style={{ color: "#C9A24D" }}>.</span>
                </h1>
                <p
                    className="text-sm mt-1"
                    style={{ color: "#2A2A2A", opacity: 0.55 }}
                >
                    Parámetros globales de la plataforma
                </p>
            </div>

            {flash?.success && (
                <div
                    className="flex items-center gap-3 mb-6 px-5 py-3.5 rounded-2xl border"
                    style={{
                        backgroundColor: "#f0fdf4",
                        borderColor: "#bbf7d0",
                    }}
                >
                    <CheckCircle size={18} color="#16a34a" />
                    <span className="text-sm font-semibold text-green-700">
                        {flash.success}
                    </span>
                </div>
            )}

            <form onSubmit={submit} className="space-y-6">
                {/* Identidad */}
                <SectionCard
                    icon={Globe}
                    title="Identidad de la Plataforma"
                    subtitle="Nombre público y configuración regional"
                >
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="md:col-span-2">
                            <Field
                                label="Nombre de la Plataforma"
                                error={errors.platform_name}
                            >
                                <input
                                    type="text"
                                    value={data.platform_name}
                                    onChange={(e) =>
                                        setData("platform_name", e.target.value)
                                    }
                                    className={inputClass}
                                    style={inputStyle}
                                    onFocus={onFocus}
                                    onBlur={onBlur}
                                    placeholder="Ej. StayPeru"
                                />
                            </Field>
                        </div>
                        <Field
                            label="Moneda (ISO 4217)"
                            error={errors.currency}
                        >
                            <select
                                value={data.currency}
                                onChange={(e) =>
                                    setData("currency", e.target.value)
                                }
                                className={inputClass}
                                style={inputStyle}
                                onFocus={onFocus}
                                onBlur={onBlur}
                            >
                                <option value="PEN">PEN — Sol Peruano</option>
                                <option value="USD">USD — Dólar</option>
                                <option value="EUR">EUR — Euro</option>
                            </select>
                        </Field>
                        <Field
                            label="País (ISO 3166-1 alpha-2)"
                            error={errors.country}
                        >
                            <select
                                value={data.country}
                                onChange={(e) =>
                                    setData("country", e.target.value)
                                }
                                className={inputClass}
                                style={inputStyle}
                                onFocus={onFocus}
                                onBlur={onBlur}
                            >
                                <option value="PE">PE — Perú</option>
                                <option value="CO">CO — Colombia</option>
                                <option value="MX">MX — México</option>
                                <option value="AR">AR — Argentina</option>
                                <option value="CL">CL — Chile</option>
                            </select>
                        </Field>
                    </div>
                </SectionCard>

                {/* Soporte */}
                <SectionCard
                    icon={Headphones}
                    title="Contacto de Soporte"
                    subtitle="Datos visibles para los usuarios"
                >
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <Field
                            label="Email de Soporte"
                            error={errors.support_email}
                        >
                            <input
                                type="email"
                                value={data.support_email}
                                onChange={(e) =>
                                    setData("support_email", e.target.value)
                                }
                                className={inputClass}
                                style={inputStyle}
                                onFocus={onFocus}
                                onBlur={onBlur}
                                placeholder="soporte@plataforma.com"
                            />
                        </Field>
                        <Field
                            label="Teléfono de Soporte"
                            error={errors.support_phone}
                        >
                            <input
                                type="text"
                                value={data.support_phone}
                                onChange={(e) =>
                                    setData("support_phone", e.target.value)
                                }
                                className={inputClass}
                                style={inputStyle}
                                onFocus={onFocus}
                                onBlur={onBlur}
                                placeholder="+51 999 999 999"
                            />
                        </Field>
                    </div>
                </SectionCard>

                {/* Mantenimiento */}
                <SectionCard
                    icon={AlertTriangle}
                    iconBg={data.maintenance_mode ? "#7f1d1d" : "#132B45"}
                    title="Modo Mantenimiento"
                    subtitle="Bloquea el acceso público a la plataforma"
                >
                    <div className="space-y-5">
                        <div
                            className="flex items-center justify-between p-4 rounded-2xl"
                            style={{
                                backgroundColor: data.maintenance_mode
                                    ? "#fef2f2"
                                    : "#f9fafb",
                                border: `1.5px solid ${data.maintenance_mode ? "#fca5a5" : "#e5e7eb"}`,
                            }}
                        >
                            <div>
                                <p
                                    className="text-sm font-bold"
                                    style={{
                                        color: data.maintenance_mode
                                            ? "#991b1b"
                                            : "#0B1F33",
                                    }}
                                >
                                    {data.maintenance_mode
                                        ? "🔴 Mantenimiento ACTIVO"
                                        : "🟢 Plataforma operativa"}
                                </p>
                                <p
                                    className="text-xs mt-0.5"
                                    style={{ color: "#2A2A2A", opacity: 0.5 }}
                                >
                                    {data.maintenance_mode
                                        ? "Los usuarios no pueden acceder"
                                        : "Todo funciona con normalidad"}
                                </p>
                            </div>
                            <label className="relative inline-flex items-center cursor-pointer">
                                <input
                                    type="checkbox"
                                    className="sr-only peer"
                                    checked={data.maintenance_mode}
                                    onChange={(e) =>
                                        setData(
                                            "maintenance_mode",
                                            e.target.checked,
                                        )
                                    }
                                />
                                <div className="w-12 h-6 bg-gray-200 rounded-full peer peer-checked:bg-red-500 after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:after:translate-x-6"></div>
                            </label>
                        </div>

                        <Field
                            label="Mensaje para los usuarios"
                            error={errors.maintenance_message}
                        >
                            <textarea
                                rows="2"
                                value={data.maintenance_message}
                                onChange={(e) =>
                                    setData(
                                        "maintenance_message",
                                        e.target.value,
                                    )
                                }
                                className={inputClass}
                                style={inputStyle}
                                onFocus={onFocus}
                                onBlur={(e) => {
                                    e.target.style.border =
                                        "1.5px solid #e5e7eb";
                                    e.target.style.backgroundColor = "#f9fafb";
                                }}
                                placeholder="Estamos realizando mejoras. Vuelve pronto."
                            />
                        </Field>
                    </div>
                </SectionCard>

                {/* Acción */}
                <div className="flex justify-end">
                    <button
                        type="submit"
                        disabled={processing}
                        className="px-10 py-3.5 rounded-2xl font-bold text-white transition-all shadow-lg flex items-center gap-2 disabled:opacity-70"
                        style={{ backgroundColor: "#0B1F33" }}
                        onMouseEnter={(e) =>
                            !processing &&
                            (e.currentTarget.style.backgroundColor = "#132B45")
                        }
                        onMouseLeave={(e) =>
                            !processing &&
                            (e.currentTarget.style.backgroundColor = "#0B1F33")
                        }
                    >
                        {processing ? (
                            <>
                                <RefreshCcw
                                    size={18}
                                    className="animate-spin"
                                />{" "}
                                Guardando...
                            </>
                        ) : (
                            <>
                                <Save size={18} /> Guardar Configuración
                            </>
                        )}
                    </button>
                </div>
            </form>
        </div>
    );
}

GeneralConfig.layout = (page) => <DashboardLayout>{page}</DashboardLayout>;
