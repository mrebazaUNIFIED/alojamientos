import React from "react";
import DashboardLayout from "@/Pages/DashboardLayout";
import { Head, useForm, Link } from "@inertiajs/react";
import { ArrowLeft, Save, Briefcase, User, KeyRound } from "lucide-react";

const InputField = ({
    label,
    value,
    onChange,
    type = "text",
    placeholder,
    error,
}) => (
    <div className="space-y-1.5">
        <label
            className="text-sm font-semibold ml-1"
            style={{ color: "#0B1F33" }}
        >
            {label}
        </label>
        <input
            type={type}
            value={value}
            placeholder={placeholder}
            onChange={onChange}
            className="w-full px-4 py-2.5 bg-gray-50 rounded-xl text-sm outline-none transition-all"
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
        {error && (
            <p className="text-red-500 text-[11px] font-medium ml-1">{error}</p>
        )}
    </div>
);

export default function AddAdminAnfitriones() {
    const { data, setData, post, processing, errors } = useForm({
        name: "",
        email: "",
        phone: "",
        document_number: "",
        gender: "male",
        status: "active",
        balance: 0.0,
        is_verified: false,
        business_name: "",
        ruc: "",
        bio: "",
        bank_account: "",
        notify_new_reservation: true,
        low_balance_threshold: 50,
        password: "",
        password_confirmation: "",
    });

    const submit = (e) => {
        e.preventDefault();
        post(route("admin.hosts.store"));
    };

    return (
        <div
            className="max-w-5xl mx-auto p-4 sm:p-8"
            style={{ minHeight: "100vh" }}
        >
            <Head title="Nuevo Anfitrión" />

            <Link
                href={route("admin.hosts.index")}
                className="inline-flex items-center text-sm font-semibold transition-colors mb-6 group"
                style={{ color: "#2A2A2A" }}
                onMouseEnter={(e) => (e.currentTarget.style.color = "#C9A24D")}
                onMouseLeave={(e) => (e.currentTarget.style.color = "#2A2A2A")}
            >
                <ArrowLeft
                    size={16}
                    className="mr-2 group-hover:-translate-x-1 transition-transform"
                />
                Volver a la lista
            </Link>

            <form onSubmit={submit} className="space-y-8">
                {/* Sección 1: Datos Personales */}
                <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-sm border border-gray-100">
                    <div className="flex items-center gap-3 mb-2">
                        <div
                            className="p-2 rounded-lg"
                            style={{ backgroundColor: "#132B45" }}
                        >
                            <User size={20} color="#C9A24D" />
                        </div>                        <h2
                            className="text-xl font-bold"
                            style={{ color: "#0B1F33" }}
                        >
                            Información del Usuario
                        </h2>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
                        <InputField
                            label="Nombre Completo"
                            value={data.name}
                            onChange={(e) => setData("name", e.target.value)}
                            placeholder="Ej. Juan Pérez"
                            error={errors.name}
                        />
                        <InputField
                            label="Correo Electrónico"
                            value={data.email}
                            onChange={(e) => setData("email", e.target.value)}
                            type="email"
                            placeholder="juan@ejemplo.com"
                            error={errors.email}
                        />
                        <InputField
                            label="Contraseña"
                            value={data.password}
                            onChange={(e) => setData("password", e.target.value)}
                            type="password"
                            placeholder="Mínimo 8 caracteres"
                            error={errors.password}
                        />
                        <InputField
                            label="Confirmar Contraseña"
                            value={data.password_confirmation}
                            onChange={(e) => setData("password_confirmation", e.target.value)}
                            type="password"
                            placeholder="Repite la contraseña"
                            error={errors.password_confirmation}
                        />
                        <InputField
                            label="Teléfono"
                            value={data.phone}
                            onChange={(e) => setData("phone", e.target.value)}
                            placeholder="+51 999 999 999"
                            error={errors.phone}
                        />
                        <InputField
                            label="DNI / Documento"
                            value={data.document_number}
                            onChange={(e) =>
                                setData("document_number", e.target.value)
                            }
                            placeholder="Ej. 12345678"
                            error={errors.document_number}
                        />
                        <div className="space-y-1.5">
                            <label
                                className="text-sm font-semibold ml-1"
                                style={{ color: "#0B1F33" }}
                            >
                                Género
                            </label>
                            <select
                                value={data.gender}
                                onChange={(e) =>
                                    setData("gender", e.target.value)
                                }
                                className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm outline-none"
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
                        <div className="space-y-1.5">
                            <label
                                className="text-sm font-semibold ml-1"
                                style={{ color: "#0B1F33" }}
                            >
                                Estado de Cuenta
                            </label>
                            <select
                                value={data.status}
                                onChange={(e) =>
                                    setData("status", e.target.value)
                                }
                                className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm outline-none"
                                onFocus={(e) =>
                                    (e.target.style.border =
                                        "1.5px solid #C9A24D")
                                }
                                onBlur={(e) =>
                                    (e.target.style.border =
                                        "1px solid #e5e7eb")
                                }
                            >
                                <option value="active">🟢 Activo</option>
                                <option value="inactive">⚪ Inactivo</option>
                                <option value="suspended">🔴 Suspendido</option>
                            </select>
                        </div>
                    </div>
                </div>

                {/* Sección 2: Perfil Comercial */}
                <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-sm border border-gray-100">
                    <div className="flex items-center gap-3 mb-8">
                        <div
                            className="p-2 rounded-lg"
                            style={{ backgroundColor: "#132B45" }}
                        >
                            <Briefcase size={20} color="#C9A24D" />
                        </div>
                        <h2
                            className="text-xl font-bold"
                            style={{ color: "#0B1F33" }}
                        >
                            Perfil Comercial
                        </h2>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        <div className="md:col-span-2">
                            <InputField
                                label="Nombre de la Empresa"
                                value={data.business_name}
                                onChange={(e) =>
                                    setData("business_name", e.target.value)
                                }
                                placeholder="Ej. Alojamientos S.A.C"
                                error={errors.business_name}
                            />
                        </div>
                        <InputField
                            label="RUC"
                            value={data.ruc}
                            onChange={(e) => setData("ruc", e.target.value)}
                            placeholder="11 dígitos"
                            error={errors.ruc}
                        />
                        <InputField
                            label="Cuenta Bancaria"
                            value={data.bank_account}
                            onChange={(e) =>
                                setData("bank_account", e.target.value)
                            }
                            placeholder="Ej. BCP 123-456789-0-12"
                            error={errors.bank_account}
                        />
                        <div className="space-y-1.5">
                            <label
                                className="text-sm font-semibold ml-1"
                                style={{ color: "#0B1F33" }}
                            >
                                Umbral Saldo Bajo (S/)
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
                                className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm outline-none"
                                onFocus={(e) => {
                                    e.target.style.border =
                                        "1.5px solid #C9A24D";
                                    e.target.style.backgroundColor = "#fff";
                                }}
                                onBlur={(e) => {
                                    e.target.style.border = "1px solid #e5e7eb";
                                    e.target.style.backgroundColor = "#f9fafb";
                                }}
                            />
                        </div>
                        <div className="md:col-span-3 space-y-1.5">
                            <label
                                className="text-sm font-semibold ml-1"
                                style={{ color: "#0B1F33" }}
                            >
                                Biografía del Anfitrión
                            </label>
                            <textarea
                                rows="3"
                                value={data.bio}
                                onChange={(e) => setData("bio", e.target.value)}
                                className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm outline-none"
                                placeholder="Cuéntanos un poco sobre el anfitrión..."
                                onFocus={(e) => {
                                    e.target.style.border =
                                        "1.5px solid #C9A24D";
                                    e.target.style.backgroundColor = "#fff";
                                }}
                                onBlur={(e) => {
                                    e.target.style.border = "1px solid #e5e7eb";
                                    e.target.style.backgroundColor = "#f9fafb";
                                }}
                            />
                        </div>
                    </div>
                </div>

                {/* Footer */}
                <div className="flex flex-col sm:flex-row items-center justify-between gap-4 bg-white p-4 rounded-2xl border border-gray-100 shadow-sm">
                    <label className="relative inline-flex items-center cursor-pointer">
                        <input
                            type="checkbox"
                            className="sr-only peer"
                            checked={data.is_verified}
                            onChange={(e) =>
                                setData("is_verified", e.target.checked)
                            }
                        />
                        <div className="w-11 h-6 bg-gray-200 rounded-full peer peer-checked:bg-amber-500 after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:after:translate-x-full"></div>
                        <span
                            className="ml-3 text-sm font-medium"
                            style={{ color: "#2A2A2A" }}
                        >
                            Verificar perfil al guardar
                        </span>
                    </label>
                    <button
                        type="submit"
                        disabled={processing}
                        className="w-full sm:w-auto px-10 py-3 rounded-xl font-bold transition-all shadow-lg flex items-center justify-center gap-2 text-white disabled:opacity-70"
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
                            "Guardando..."
                        ) : (
                            <>
                                <Save size={18} /> Guardar Anfitrión
                            </>
                        )}
                    </button>
                </div>
            </form>
        </div>
    );
}

AddAdminAnfitriones.layout = (page) => (
    <DashboardLayout>{page}</DashboardLayout>
);
