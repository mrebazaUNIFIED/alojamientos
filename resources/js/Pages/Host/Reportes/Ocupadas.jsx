import React from "react";
import DashboardLayout from "@/Pages/DashboardLayout";
import { Head } from "@inertiajs/react";
import { CalendarCheck, XCircle, BedDouble, TrendingUp } from "lucide-react";

const StatCard = ({ label, value, Icon, color = "#C9A24D" }) => (
    <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
        <div className="p-2.5 rounded-xl inline-block mb-3" style={{ backgroundColor: "#132B45" }}>
            <Icon size={20} color={color} />
        </div>
        <p className="text-sm font-medium text-gray-500">{label}</p>
        <h3 className="text-2xl font-extrabold mt-1" style={{ color: "#0B1F33" }}>{value}</h3>
    </div>
);

export default function Ocupadas({ monthly, topRooms, totalReservations, cancelled }) {
    const maxPct = Math.max(...monthly.map((m) => m.percentage), 1);

    return (
        <div className="p-6 sm:p-8 min-h-screen">
            <Head title="Reportes de Ocupación" />

            <div className="mb-8">
                <h1 className="text-2xl font-extrabold tracking-tight" style={{ color: "#0B1F33" }}>
                    Ocupación <span style={{ color: "#C9A24D" }}>.</span>
                </h1>
                <p className="text-sm mt-0.5" style={{ color: "#2A2A2A", opacity: 0.5 }}>
                    Tasa de ocupación de tus habitaciones por mes
                </p>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 mb-8">
                <StatCard label="Reservas Completadas" value={totalReservations} Icon={CalendarCheck} />
                <StatCard label="Reservas Canceladas" value={cancelled} Icon={XCircle} color="#f87171" />
                <StatCard
                    label="Ocupación Promedio (6m)"
                    value={monthly.length
                        ? (monthly.reduce((s, m) => s + m.percentage, 0) / monthly.length).toFixed(1) + "%"
                        : "0%"}
                    Icon={TrendingUp}
                />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Bar chart */}
                <div className="lg:col-span-2 bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
                    <h2 className="text-base font-bold mb-1" style={{ color: "#0B1F33" }}>Tasa de Ocupación Mensual</h2>
                    <p className="text-xs mb-6" style={{ color: "#2A2A2A", opacity: 0.5 }}>Últimos 6 meses</p>

                    <div className="relative rounded-xl p-4 pb-0" style={{ backgroundColor: "#f9fafb", height: "220px" }}>
                        <div className="flex items-end justify-between h-full gap-2 px-2 pb-8">
                            {monthly.map((bar, i) => {
                                const h = Math.max(5, Math.round((bar.percentage / 100) * 100));
                                return (
                                    <div key={i} className="flex-1 flex flex-col items-center justify-end h-full group relative">
                                        <div className="absolute bottom-full mb-2 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity z-10 bg-[#0B1F33] text-white text-[10px] rounded-lg px-2.5 py-1.5 whitespace-nowrap shadow-lg pointer-events-none">
                                            <p className="font-semibold">{bar.month}</p>
                                            <p>{bar.percentage}% ocupado</p>
                                            <p className="text-[#C9A24D]">{bar.occupied} noches</p>
                                        </div>
                                        <div
                                            className="w-full rounded-t-lg"
                                            style={{
                                                height: `${h}%`,
                                                backgroundColor: bar.percentage >= 70 ? "#15803d" : bar.percentage >= 40 ? "#C9A24D" : "#132B45",
                                            }}
                                        />
                                    </div>
                                );
                            })}
                        </div>
                        <div className="absolute bottom-2 left-6 right-6 flex justify-between">
                            {monthly.map((bar, i) => (
                                <span key={i} className="text-[9px] font-bold uppercase flex-1 text-center" style={{ color: "#2A2A2A", opacity: 0.4 }}>
                                    {bar.month.split(" ")[0]}
                                </span>
                            ))}
                        </div>
                    </div>

                    {/* Legend */}
                    <div className="flex gap-5 mt-4">
                        {[{ color: "#15803d", label: "Alta (≥70%)" }, { color: "#C9A24D", label: "Media (40-70%)" }, { color: "#132B45", label: "Baja (<40%)" }].map((l) => (
                            <div key={l.label} className="flex items-center gap-1.5">
                                <div className="w-3 h-3 rounded-sm" style={{ backgroundColor: l.color }} />
                                <span className="text-xs text-gray-500">{l.label}</span>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Top rooms */}
                <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
                    <div className="px-6 py-4 border-b border-gray-50">
                        <h2 className="text-base font-bold" style={{ color: "#0B1F33" }}>Top Habitaciones</h2>
                        <p className="text-xs mt-0.5" style={{ color: "#2A2A2A", opacity: 0.5 }}>Por número de reservas</p>
                    </div>
                    <div className="p-4 space-y-3">
                        {topRooms.map((room, i) => (
                            <div key={i} className="flex items-center gap-3 p-3 rounded-xl hover:bg-gray-50 transition-colors">
                                <div
                                    className="w-8 h-8 rounded-xl flex items-center justify-center text-sm font-extrabold text-white shrink-0"
                                    style={{ backgroundColor: i === 0 ? "#C9A24D" : "#132B45" }}
                                >
                                    {i + 1}
                                </div>
                                <div className="flex-1 min-w-0">
                                    <p className="text-sm font-semibold truncate" style={{ color: "#0B1F33" }}>{room.name}</p>
                                    <p className="text-xs text-gray-400">{room.price} / noche</p>
                                </div>
                                <p className="text-sm font-bold text-gray-600 shrink-0">{room.count} res.</p>
                            </div>
                        ))}
                        {topRooms.length === 0 && (
                            <p className="text-center text-sm text-gray-400 py-6">Sin datos aún</p>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}

Ocupadas.layout = (page) => <DashboardLayout>{page}</DashboardLayout>;
