import React from "react";
import DashboardLayout from "@/Pages/DashboardLayout";
import { Head } from "@inertiajs/react";
import {
    BarChart3,
    DollarSign,
    Building,
    TrendingUp,
} from "lucide-react";

const SummaryCard = ({ label, value, Icon }) => (
    <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
        <div className="p-2.5 rounded-xl inline-block mb-3" style={{ backgroundColor: "#132B45" }}>
            <Icon size={20} color="#C9A24D" />
        </div>
        <p className="text-sm font-medium" style={{ color: "#2A2A2A", opacity: 0.6 }}>{label}</p>
        <h3 className="text-2xl font-extrabold mt-1 tracking-tight" style={{ color: "#0B1F33" }}>{value}</h3>
    </div>
);

export default function Reportes({ monthlyRevenue, topProperties, summary }) {
    // Compute max for bar normalization
    const maxRevenue = Math.max(...monthlyRevenue.map((m) => m.revenue), 1);

    return (
        <div className="p-6 sm:p-8 min-h-screen">
            <Head title="Reportes Financieros" />

            <div className="mb-8">
                <h1 className="text-2xl font-extrabold tracking-tight" style={{ color: "#0B1F33" }}>
                    Reportes <span style={{ color: "#C9A24D" }}>.</span>
                </h1>
                <p className="text-sm mt-0.5" style={{ color: "#2A2A2A", opacity: 0.5 }}>
                    Resumen de rendimiento financiero — {summary.year}
                </p>
            </div>

            {/* Summary KPIs */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-8">
                <SummaryCard label={`Revenue Total ${summary.year}`} value={summary.totalAnnualRevenue} Icon={DollarSign} />
                <SummaryCard label={`Comisiones Recaudadas ${summary.year}`} value={summary.totalAnnualFees} Icon={TrendingUp} />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Monthly bar chart */}
                <div className="lg:col-span-2 bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
                    <div className="mb-6">
                        <h2 className="text-base font-bold" style={{ color: "#0B1F33" }}>
                            Ingresos Mensuales
                        </h2>
                        <p className="text-xs mt-0.5" style={{ color: "#2A2A2A", opacity: 0.5 }}>
                            Últimos 12 meses — Revenue total vs. comisión plataforma
                        </p>
                    </div>

                    {/* Bar Chart */}
                    <div className="relative rounded-xl p-4 pb-0" style={{ backgroundColor: "#f9fafb", height: "260px" }}>
                        <div className="flex items-end justify-between h-full gap-1.5 px-2 pb-8">
                            {monthlyRevenue.map((bar, i) => {
                                const pctRevenue = Math.max(5, Math.round((bar.revenue / maxRevenue) * 100));
                                const pctFees = bar.revenue > 0
                                    ? Math.max(2, Math.round((bar.fees / bar.revenue) * pctRevenue))
                                    : 2;
                                return (
                                    <div key={i} className="flex-1 flex flex-col items-center justify-end gap-1 h-full group relative">
                                        {/* Tooltip */}
                                        <div className="absolute bottom-full mb-2 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity z-10 bg-[#0B1F33] text-white text-[10px] rounded-lg px-2.5 py-1.5 whitespace-nowrap shadow-lg pointer-events-none">
                                            <p className="font-semibold">{bar.month}</p>
                                            <p>Revenue: S/{bar.revenue.toLocaleString()}</p>
                                            <p className="text-[#C9A24D]">Comisión: S/{bar.fees.toLocaleString()}</p>
                                        </div>
                                        {/* Revenue bar */}
                                        <div className="w-full relative rounded-t-lg cursor-pointer" style={{ height: `${pctRevenue}%`, backgroundColor: "#132B45" }}>
                                            {/* Commission overlay */}
                                            <div
                                                className="absolute bottom-0 left-0 right-0 rounded-t-lg"
                                                style={{ height: `${Math.min(100, Math.round((pctFees / pctRevenue) * 100))}%`, backgroundColor: "#C9A24D" }}
                                            />
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                        {/* Month labels */}
                        <div className="absolute bottom-2 left-6 right-6 flex justify-between">
                            {monthlyRevenue.map((bar, i) => (
                                <span key={i} className="text-[9px] font-bold uppercase flex-1 text-center" style={{ color: "#2A2A2A", opacity: 0.4 }}>
                                    {bar.month.split(" ")[0]}
                                </span>
                            ))}
                        </div>
                    </div>

                    {/* Legend */}
                    <div className="flex gap-6 mt-4">
                        <div className="flex items-center gap-2">
                            <div className="w-3 h-3 rounded-sm" style={{ backgroundColor: "#132B45" }} />
                            <span className="text-xs text-gray-500">Revenue Total</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <div className="w-3 h-3 rounded-sm" style={{ backgroundColor: "#C9A24D" }} />
                            <span className="text-xs text-gray-500">Comisión Plataforma</span>
                        </div>
                    </div>
                </div>

                {/* Top Properties */}
                <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
                    <div className="px-6 py-4 border-b border-gray-50">
                        <h2 className="text-base font-bold" style={{ color: "#0B1F33" }}>
                            Top Propiedades
                        </h2>
                        <p className="text-xs mt-0.5" style={{ color: "#2A2A2A", opacity: 0.5 }}>
                            Por revenue total generado
                        </p>
                    </div>
                    <div className="p-4 space-y-3">
                        {topProperties.map((p, i) => (
                            <div key={i} className="flex items-center gap-3 p-3 rounded-xl hover:bg-gray-50 transition-colors">
                                <div
                                    className="w-8 h-8 rounded-xl flex items-center justify-center text-sm font-extrabold text-white shrink-0"
                                    style={{ backgroundColor: i === 0 ? "#C9A24D" : "#132B45" }}
                                >
                                    {i + 1}
                                </div>
                                <div className="flex-1 min-w-0">
                                    <p className="text-sm font-semibold truncate" style={{ color: "#0B1F33" }}>{p.property}</p>
                                    <p className="text-xs" style={{ color: "#2A2A2A", opacity: 0.5 }}>{p.total_reservations} reservas</p>
                                </div>
                                <p className="text-sm font-bold text-green-600 shrink-0">{p.total_revenue}</p>
                            </div>
                        ))}
                        {topProperties.length === 0 && (
                            <p className="text-center text-sm text-gray-400 py-6">No hay datos disponibles</p>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}

Reportes.layout = (page) => <DashboardLayout>{page}</DashboardLayout>;
