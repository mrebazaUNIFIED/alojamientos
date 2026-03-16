import React from "react";
import DashboardLayout from "@/Pages/DashboardLayout";
import { Head, useForm, Link } from "@inertiajs/react";
import {
    ArrowLeft,
    Save,
    User,
    Briefcase,
    Settings,
    RefreshCcw,
    KeyRound,
} from "lucide-react";

const InputField = ({
    label,
    value,
    onChange,
    type = "text",
    placeholder,
    helpText,
    error,
}) => (
    <div className="space-y-1.5">
        <label className="text-sm font-bold ml-1" style={{ color: "#0B1F33" }}>
            {label}
        </label>
        <input
            type={type}
            value={value}
            placeholder={placeholder}
            onChange={onChange}
            className="w-full px-4 py-2.5 bg-gray-50 rounded-2xl text-sm outline-none transition-all"
            style={{
                border: error ? "1.5px solid #ef4444" : "1.5px solid #e5e7eb",
            }}
            onFocus={(e) => {
                e.target.style.border = "1.5px solid #C9A24D";
                e.target.style.backgroundColor = "#fff";
            }}
            onBlur={(e) => {
                e.target.style.border = error
                    ? "1.5px solid #ef4444"
                    : "1.5px solid #e5e7eb";
                e.target.style.backgroundColor = "#f9fafb";
            }}
        />
        {error ? (
            <p className="text-red-500 text-[11px] font-medium ml-1">{error}</p>
        ) : (
            helpText && (
                <p className="text-gray-400 text-[11px] ml-1">{helpText}</p>
            )
        )}
    </div>
);

export default function EditAnfitrionesPage({ anfitrion }) {
    const { data, setData, put, processing, errors } = useForm({
        name: anfitrion.name || "",
        email: anfitrion.email || "",
        phone: anfitrion.phone || "",
        document_number: anfitrion.document_number || "",
        gender: anfitrion.gender || "male",
        status: anfitrion.status || "active",
        business_name: anfitrion.host_profile?.business_name || "",
        ruc: anfitrion.host_profile?.ruc || "",
        bio: anfitrion.host_profile?.bio || "",
        bank_account: anfitrion.host_profile?.bank_account || "",
        notify_new_reservation:
            !!anfitrion.host_profile?.notify_new_reservation,
        low_balance_threshold:
            anfitrion.host_profile?.low_balance_threshold || 50,
        password: "",
        password_confirmation: "",
    });

    const submit = (e) => {
        e.preventDefault();
        put(route("admin.hosts.update", anfitrion.id));
    };

    return (
        <div className="max-w-5xl mx-auto p-4 sm:p-8 min-h-screen">
            <Head title={`Editar ${anfitrion.name}`} />

            <div className="mb-8">
                <Link
                    href={route("admin.hosts.index")}
                    className="inline-flex items-center text-sm font-semibold transition-colors mb-4 group"
                    style={{ color: "#2A2A2A", opacity: 0.6 }}
                    onMouseEnter={(e) => {
                        e.currentTarget.style.color = "#C9A24D";
                        e.currentTarget.style.opacity = 1;
                    }}
                    onMouseLeave={(e) => {
                        e.currentTarget.style.color = "#2A2A2A";
                        e.currentTarget.style.opacity = 0.6;
                    }}
                >
                    <ArrowLeft
                        size={16}
                        className="mr-2 group-hover:-translate-x-1 transition-transform"
                    />
                    Volver al listado
                </Link>
                <h1
                    className="text-3xl font-extrabold tracking-tight"
                    style={{ color: "#0B1F33" }}
                >
                    Editar Perfil <span style={{ color: "#C9A24D" }}>.</span>
                </h1>
                <p
                    className="text-sm mt-1"
                    style={{ color: "#2A2A2A", opacity: 0.6 }}
                >
                    Actualizando la cuenta de {anfitrion.name}
                </p>
            </div>

            <form onSubmit={submit} className="space-y-6">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    {/* Columna Principal */}
                    <div className="lg:col-span-2 space-y-6">
                        {/* Datos de Cuenta */}
                        <div className="bg-white rounded-[2.5rem] p-8 shadow-sm border border-gray-100">
                            <div className="flex items-center gap-3 mb-3">
                                <div
                                    className="p-2.5 rounded-2xl"
                                    style={{ backgroundColor: "#132B45" }}
                                >
                                    <User size={20} color="#C9A24D" />
                                </div>
                                <h2
                                    className="text-lg font-bold"
                                    style={{ color: "#0B1F33" }}
                                >
                                    Información Personal
                                </h2>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
                                <InputField
                                    label="Nombre Completo"
                                    value={data.name}
                                    onChange={(e) =>
                                        setData("name", e.target.value)
                                    }
                                    error={errors.name}
                                />
                                <InputField
                                    label="Correo Electrónico"
                                    value={data.email}
                                    onChange={(e) =>
                                        setData("email", e.target.value)
                                    }
                                    type="email"
                                    error={errors.email}
                                />
                                <InputField
                                    label="Nueva Contraseña"
                                    value={data.password}
                                    onChange={(e) => setData("password", e.target.value)}
                                    type="password"
                                    placeholder="Dejar en blanco para no cambiar"
                                    helpText="Mínimo 8 caracteres"
                                    error={errors.password}
                                />
                                <InputField
                                    label="Confirmar Contraseña"
                                    value={data.password_confirmation}
                                    onChange={(e) => setData("password_confirmation", e.target.value)}
                                    type="password"
                                    placeholder="Repite la nueva contraseña"
                                    error={errors.password_confirmation}
                                />
                                <InputField
                                    label="DNI / Documento"
                                    value={data.document_number}
                                    onChange={(e) =>
                                        setData(
                                            "document_number",
                                            e.target.value,
                                        )
                                    }
                                    error={errors.document_number}
                                />
                                <InputField
                                    label="Teléfono"
                                    value={data.phone}
                                    onChange={(e) =>
                                        setData("phone", e.target.value)
                                    }
                                    error={errors.phone}
                                />
                                <div className="space-y-1.5">
                                    <label
                                        className="text-sm font-bold ml-1"
                                        style={{ color: "#0B1F33" }}
                                    >
                                        Género
                                    </label>
                                    <select
                                        value={data.gender}
                                        onChange={(e) =>
                                            setData("gender", e.target.value)
                                        }
                                        className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-2xl text-sm outline-none font-medium"
                                        onFocus={(e) =>
                                            (e.target.style.border =
                                                "1.5px solid #C9A24D")
                                        }
                                        onBlur={(e) =>
                                            (e.target.style.border =
                                                "1px solid #e5e7eb")
                                        }
                                    >
                                        <option value="male">Masculino</option>
                                        <option value="female">Femenino</option>
                                        <option value="other">Otro</option>
                                    </select>
                                </div>
                            </div>
                        </div>

                        {/* Datos de Negocio */}
                        <div className="bg-white rounded-[2.5rem] p-8 shadow-sm border border-gray-100">
                            <div className="flex items-center gap-3 mb-8">
                                <div
                                    className="p-2.5 rounded-2xl"
                                    style={{ backgroundColor: "#132B45" }}
                                >
                                    <Briefcase size={20} color="#C9A24D" />
                                </div>
                                <h2
                                    className="text-lg font-bold"
                                    style={{ color: "#0B1F33" }}
                                >
                                    Perfil Comercial
                                </h2>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="md:col-span-2">
                                    <InputField
                                        label="Nombre del Negocio"
                                        value={data.business_name}
                                        onChange={(e) =>
                                            setData(
                                                "business_name",
                                                e.target.value,
                                            )
                                        }
                                        error={errors.business_name}
                                    />
                                </div>
                                <InputField
                                    label="Número de RUC"
                                    value={data.ruc}
                                    onChange={(e) =>
                                        setData("ruc", e.target.value)
                                    }
                                    error={errors.ruc}
                                />
                                <InputField
                                    label="Cuenta Bancaria"
                                    value={data.bank_account}
                                    onChange={(e) =>
                                        setData("bank_account", e.target.value)
                                    }
                                    error={errors.bank_account}
                                />
                                <div className="md:col-span-2 space-y-1.5">
                                    <label
                                        className="text-sm font-bold ml-1"
                                        style={{ color: "#0B1F33" }}
                                    >
                                        Biografía / Descripción
                                    </label>
                                    <textarea
                                        rows="4"
                                        value={data.bio}
                                        onChange={(e) =>
                                            setData("bio", e.target.value)
                                        }
                                        className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-2xl text-sm outline-none transition-all"
                                        onFocus={(e) => {
                                            e.target.style.border =
                                                "1.5px solid #C9A24D";
                                            e.target.style.backgroundColor =
                                                "#fff";
                                        }}
                                        onBlur={(e) => {
                                            e.target.style.border =
                                                "1px solid #e5e7eb";
                                            e.target.style.backgroundColor =
                                                "#f9fafb";
                                        }}
                                    />
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Columna Lateral */}
                    <div className="space-y-6">
                        <div className="bg-white rounded-[2.5rem] p-8 shadow-sm border border-gray-100">
                            <div className="flex items-center gap-3 mb-6">
                                <div
                                    className="p-2.5 rounded-2xl"
                                    style={{ backgroundColor: "#132B45" }}
                                >
                                    <Settings size={20} color="#C9A24D" />
                                </div>
                                <h2
                                    className="text-lg font-bold"
                                    style={{ color: "#0B1F33" }}
                                >
                                    Configuración
                                </h2>
                            </div>

                            <div className="space-y-6">
                                <div className="space-y-1.5">
                                    <label
                                        className="text-sm font-bold"
                                        style={{ color: "#0B1F33" }}
                                    >
                                        Estado del Anfitrión
                                    </label>
                                    <select
                                        value={data.status}
                                        onChange={(e) =>
                                            setData("status", e.target.value)
                                        }
                                        className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-2xl text-sm outline-none font-medium"
                                        onFocus={(e) =>
                                            (e.target.style.border =
                                                "1.5px solid #C9A24D")
                                        }
                                        onBlur={(e) =>
                                            (e.target.style.border =
                                                "1px solid #e5e7eb")
                                        }
                                    >
                                        <option value="active">
                                            🟢 Activo
                                        </option>
                                        <option value="inactive">
                                            ⚪ Inactivo
                                        </option>
                                        <option value="suspended">
                                            🔴 Suspendido
                                        </option>
                                    </select>
                                </div>

                                <div className="pt-4 border-t border-gray-50">
                                    <label className="flex items-center gap-3 cursor-pointer">
                                        <div className="relative">
                                            <input
                                                type="checkbox"
                                                className="sr-only peer"
                                                checked={
                                                    data.notify_new_reservation
                                                }
                                                onChange={(e) =>
                                                    setData(
                                                        "notify_new_reservation",
                                                        e.target.checked,
                                                    )
                                                }
                                            />
                                            <div className="w-11 h-6 bg-gray-200 rounded-full peer peer-checked:bg-amber-500 after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:after:translate-x-full"></div>
                                        </div>
                                        <div className="flex flex-col">
                                            <span
                                                className="text-sm font-bold"
                                                style={{ color: "#0B1F33" }}
                                            >
                                                Notificaciones
                                            </span>
                                            <span
                                                className="text-[10px] uppercase font-bold tracking-tight"
                                                style={{ color: "#C9A24D" }}
                                            >
                                                Reservas nuevas
                                            </span>
                                        </div>
                                    </label>
                                </div>

                                <div className="space-y-1.5">
                                    <label
                                        className="text-sm font-bold"
                                        style={{ color: "#0B1F33" }}
                                    >
                                        Umbral de Saldo Bajo (S/)
                                    </label>
                                    <input
                                        type="number"
                                        value={data.low_balance_threshold}
                                        onChange={(e) =>
                                            setData(
                                                "low_balance_threshold",
                                                e.target.value,
                                            )
                                        }
                                        className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-2xl text-sm outline-none"
                                        onFocus={(e) => {
                                            e.target.style.border =
                                                "1.5px solid #C9A24D";
                                            e.target.style.backgroundColor =
                                                "#fff";
                                        }}
                                        onBlur={(e) => {
                                            e.target.style.border =
                                                "1px solid #e5e7eb";
                                            e.target.style.backgroundColor =
                                                "#f9fafb";
                                        }}
                                    />
                                </div>
                            </div>
                        </div>

                        <button
                            type="submit"
                            disabled={processing}
                            className="w-full py-4 rounded-[2rem] font-bold transition-all shadow-xl flex items-center justify-center gap-3 text-white active:scale-95 disabled:opacity-70"
                            style={{ backgroundColor: "#C9A24D" }}
                            onMouseEnter={(e) =>
                                !processing &&
                                (e.currentTarget.style.backgroundColor =
                                    "#E2C17D")
                            }
                            onMouseLeave={(e) =>
                                !processing &&
                                (e.currentTarget.style.backgroundColor =
                                    "#C9A24D")
                            }
                        >
                            {processing ? (
                                <RefreshCcw
                                    size={20}
                                    className="animate-spin"
                                />
                            ) : (
                                <>
                                    <Save size={20} /> Guardar Cambios
                                </>
                            )}
                        </button>

                        <Link
                            href={route("admin.hosts.index")}
                            className="w-full py-4 bg-white border border-gray-200 rounded-[2rem] font-bold transition-all flex items-center justify-center hover:bg-gray-50"
                            style={{ color: "#0B1F33" }}
                        >
                            Cancelar
                        </Link>
                    </div>
                </div>
            </form>
        </div>
    );
}

EditAnfitrionesPage.layout = (page) => (
    <DashboardLayout>{page}</DashboardLayout>
);
