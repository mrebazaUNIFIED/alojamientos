import React from "react";
import DashboardLayout from "@/Pages/DashboardLayout";
import { Head, useForm, usePage } from "@inertiajs/react";
import { Save, Percent, RefreshCcw, CheckCircle, Info } from "lucide-react";

export default function ComisionesConfig({ settings }) {
    const { flash } = usePage().props;

    const { data, setData, put, processing, errors } = useForm({
        commission_percent: settings.commission_percent,
    });

    const submit = (e) => {
        e.preventDefault();
        put(route("admin.settings.comisiones.update"));
    };

    // Simulador en tiempo real
    const example = 100;
    const cut = (((data.commission_percent || 0) / 100) * example).toFixed(2);
    const hostGets = (example - parseFloat(cut)).toFixed(2);

    return (
        <div className="max-w-2xl mx-auto p-4 sm:p-8 min-h-screen">
            <Head title="Comisiones" />

            {/* Header */}
            <div className="mb-8">
                <h1
                    className="text-3xl font-extrabold tracking-tight"
                    style={{ color: "#0B1F33" }}
                >
                    Comisiones <span style={{ color: "#C9A24D" }}>.</span>
                </h1>
                <p
                    className="text-sm mt-1"
                    style={{ color: "#2A2A2A", opacity: 0.55 }}
                >
                    Porcentaje que se descuenta del saldo del anfitrión por cada
                    reserva completada
                </p>
            </div>

            {/* Flash */}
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
                {/* Campo único */}
                <div className="bg-white rounded-3xl p-8 shadow-sm border border-gray-100">
                    <div className="flex items-center gap-3 mb-8">
                        <div
                            className="p-2.5 rounded-2xl"
                            style={{ backgroundColor: "#132B45" }}
                        >
                            <Percent size={20} color="#C9A24D" />
                        </div>
                        <div>
                            <h2
                                className="text-lg font-bold"
                                style={{ color: "#0B1F33" }}
                            >
                                Comisión por reserva
                            </h2>
                            <p
                                className="text-xs mt-0.5"
                                style={{ color: "#2A2A2A", opacity: 0.5 }}
                            >
                                Se aplica automáticamente al saldo del anfitrión
                            </p>
                        </div>
                    </div>

                    {/* Input grande destacado */}
                    <div className="flex items-center justify-center gap-4 py-6">
                        <div className="relative w-52">
                            <input
                                type="number"
                                step="0.1"
                                min="0"
                                max="100"
                                value={data.commission_percent}
                                onChange={(e) =>
                                    setData(
                                        "commission_percent",
                                        e.target.value,
                                    )
                                }
                                className="w-full text-center text-4xl font-extrabold bg-gray-50 rounded-2xl py-5 outline-none transition-all"
                                style={{
                                    border: errors.commission_percent
                                        ? "2px solid #ef4444"
                                        : "2px solid #e5e7eb",
                                    color: "#0B1F33",
                                }}
                                onFocus={(e) => {
                                    e.target.style.border = "2px solid #C9A24D";
                                    e.target.style.backgroundColor = "#fff";
                                }}
                                onBlur={(e) => {
                                    e.target.style.border =
                                        errors.commission_percent
                                            ? "2px solid #ef4444"
                                            : "2px solid #e5e7eb";
                                    e.target.style.backgroundColor = "#f9fafb";
                                }}
                            />
                            <span
                                className="absolute right-4 top-1/2 -translate-y-1/2 text-2xl font-extrabold"
                                style={{ color: "#C9A24D" }}
                            >
                                %
                            </span>
                        </div>
                    </div>

                    {errors.commission_percent && (
                        <p className="text-center text-red-500 text-sm font-medium mt-1">
                            {errors.commission_percent}
                        </p>
                    )}

                    {/* Simulador */}
                    <div
                        className="mt-6 p-5 rounded-2xl"
                        style={{
                            backgroundColor: "#F5F5F5",
                            border: "1px solid #e5e7eb",
                        }}
                    >
                        <div className="flex items-center gap-2 mb-4">
                            <Info size={14} style={{ color: "#C9A24D" }} />
                            <span
                                className="text-xs font-bold uppercase tracking-wide"
                                style={{ color: "#0B1F33", opacity: 0.6 }}
                            >
                                Simulador — reserva de S/ {example}
                            </span>
                        </div>
                        <div className="grid grid-cols-3 gap-3">
                            <div className="text-center p-3 bg-white rounded-xl border border-gray-100">
                                <p
                                    className="text-[10px] uppercase font-bold tracking-wide mb-1"
                                    style={{ color: "#2A2A2A", opacity: 0.5 }}
                                >
                                    Reserva
                                </p>
                                <p
                                    className="text-lg font-extrabold"
                                    style={{ color: "#0B1F33" }}
                                >
                                    S/ {example}
                                </p>
                            </div>
                            <div className="text-center p-3 bg-white rounded-xl border border-gray-100">
                                <p
                                    className="text-[10px] uppercase font-bold tracking-wide mb-1"
                                    style={{ color: "#2A2A2A", opacity: 0.5 }}
                                >
                                    Comisión
                                </p>
                                <p
                                    className="text-lg font-extrabold"
                                    style={{ color: "#ef4444" }}
                                >
                                    -S/ {cut}
                                </p>
                            </div>
                            <div
                                className="text-center p-3 rounded-xl border"
                                style={{
                                    backgroundColor: "#132B45",
                                    borderColor: "#132B45",
                                }}
                            >
                                <p
                                    className="text-[10px] uppercase font-bold tracking-wide mb-1"
                                    style={{ color: "#C9A24D", opacity: 0.8 }}
                                >
                                    Anfitrión recibe
                                </p>
                                <p className="text-lg font-extrabold text-white">
                                    S/ {hostGets}
                                </p>
                            </div>
                        </div>
                    </div>
                </div>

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
                                <Save size={18} /> Guardar Comisión
                            </>
                        )}
                    </button>
                </div>
            </form>
        </div>
    );
}

ComisionesConfig.layout = (page) => <DashboardLayout>{page}</DashboardLayout>;
