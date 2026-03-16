import React from "react";
import DashboardLayout from "@/Pages/DashboardLayout";
import { Head } from "@inertiajs/react";
import { DollarSign, Building, CalendarCheck, Star } from "lucide-react";

const StatCard = ({ label, value, Icon }) => (
    <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
        <div className="p-2.5 rounded-xl inline-block mb-3" style={{ backgroundColor: "#132B45" }}>
            <Icon size={20} color="#C9A24D" />
        </div>
        <p className="text-sm font-medium text-gray-500">{label}</p>
        <h3 className="text-2xl font-extrabold mt-1" style={{ color: "#0B1F33" }}>{value}</h3>
    </div>
);

const STATUS_STYLE = {
    active:   { bg: "#f0fdf4", color: "#15803d" },
    pending:  { bg: "#fffbeb", color: "#b45309" },
    inactive: { bg: "#f3f4f6", color: "#6b7280" },
    rejected: { bg: "#fef2f2", color: "#b91c1c" },
};

export default function Rendimiento({ propertyStats, monthlyRevenue, summary }) {
    const maxRevenue = Math.max(...monthlyRevenue.map((m) => m.revenue), 1);

    return (
        <div className="p-6 sm:p-8 min-h-screen">
            <Head title="Rendimiento por Propiedad" />

            <div className="mb-8">
                <h1 className="text-2xl font-extrabold tracking-tight" style={{ color: "#0B1F33" }}>
                    Rendimiento <span style={{ color: "#C9A24D" }}>.</span>
                </h1>
                <p className="text-sm mt-0.5" style={{ color: "#2A2A2A", opacity: 0.5 }}>
                    Performance financiero por propiedad
                </p>
            </div>

            {/* KPIs */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 mb-8">
                <StatCard label="Revenue Total" value={summary.totalRevenue} Icon={DollarSign} />
                <StatCard label="Reservas Completadas" value={summary.totalCompleted} Icon={CalendarCheck} />
                <StatCard label="Propiedades" value={summary.totalProperties} Icon={Building} />
            </div>

            {/* Revenue chart */}
            <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm mb-6">
                <h2 className="text-base font-bold mb-1" style={{ color: "#0B1F33" }}>Revenue Mensual</h2>
                <p className="text-xs mb-6" style={{ color: "#2A2A2A", opacity: 0.5 }}>Últimos 6 meses</p>

                <div className="relative rounded-xl p-4 pb-0" style={{ backgroundColor: "#f9fafb", height: "200px" }}>
                    <div className="flex items-end justify-between h-full gap-2 px-2 pb-8">
                        {monthlyRevenue.map((bar, i) => {
                            const h = Math.max(5, Math.round((bar.revenue / maxRevenue) * 100));
                            return (
                                <div key={i} className="flex-1 flex flex-col items-center justify-end h-full group relative">
                                    <div className="absolute bottom-full mb-2 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity z-10 bg-[#0B1F33] text-white text-[10px] rounded-lg px-2.5 py-1.5 whitespace-nowrap shadow-lg pointer-events-none">
                                        <p className="font-semibold">{bar.month}</p>
                                        <p>S/ {bar.revenue.toLocaleString()}</p>
                                    </div>
                                    <div
                                        className="w-full rounded-t-lg cursor-pointer transition-all duration-300"
                                        style={{ height: `${h}%`, backgroundColor: "#132B45" }}
                                        onMouseEnter={(e) => e.currentTarget.style.backgroundColor = "#C9A24D"}
                                        onMouseLeave={(e) => e.currentTarget.style.backgroundColor = "#132B45"}
                                    />
                                </div>
                            );
                        })}
                    </div>
                    <div className="absolute bottom-2 left-6 right-6 flex justify-between">
                        {monthlyRevenue.map((bar, i) => (
                            <span key={i} className="text-[9px] font-bold uppercase flex-1 text-center" style={{ color: "#2A2A2A", opacity: 0.4 }}>
                                {bar.month.split(" ")[0]}
                            </span>
                        ))}
                    </div>
                </div>
            </div>

            {/* Per property table */}
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
                <div className="px-6 py-4 border-b border-gray-50">
                    <h2 className="text-base font-bold" style={{ color: "#0B1F33" }}>Detalle por Propiedad</h2>
                </div>
                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead>
                            <tr style={{ backgroundColor: "#f9fafb" }}>
                                {["Propiedad", "Ciudad", "Revenue", "Neto", "Reservas", "Calificación", "Reseñas", "Estado"].map((h) => (
                                    <th key={h} className="px-5 py-3 text-[11px] font-bold uppercase tracking-wider" style={{ color: "#2A2A2A", opacity: 0.45 }}>
                                        {h}
                                    </th>
                                ))}
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-50">
                            {propertyStats.map((p) => {
                                const s = STATUS_STYLE[p.status] || STATUS_STYLE.inactive;
                                return (
                                    <tr key={p.id} className="hover:bg-gray-50/60 transition-colors">
                                        <td className="px-5 py-4">
                                            <p className="text-sm font-semibold" style={{ color: "#0B1F33" }}>{p.name}</p>
                                        </td>
                                        <td className="px-5 py-4 text-sm text-gray-500">{p.city}</td>
                                        <td className="px-5 py-4 text-sm font-bold text-green-600">{p.revenue}</td>
                                        <td className="px-5 py-4 text-sm font-medium" style={{ color: "#0B1F33" }}>{p.net_revenue}</td>
                                        <td className="px-5 py-4 text-sm text-gray-600">{p.reservations}</td>
                                        <td className="px-5 py-4">
                                            <span className="flex items-center gap-1 text-sm font-bold text-yellow-600">
                                                <Star size={12} fill="currentColor" /> {p.avg_rating}
                                            </span>
                                        </td>
                                        <td className="px-5 py-4 text-sm text-gray-500">{p.reviews}</td>
                                        <td className="px-5 py-4">
                                            <span className="inline-block text-xs font-bold px-2.5 py-1 rounded-full" style={{ backgroundColor: s.bg, color: s.color }}>
                                                {p.status}
                                            </span>
                                        </td>
                                    </tr>
                                );
                            })}
                            {propertyStats.length === 0 && (
                                <tr>
                                    <td colSpan="8" className="px-6 py-10 text-center text-sm text-gray-400">
                                        No tienes propiedades activas aún
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}

Rendimiento.layout = (page) => <DashboardLayout>{page}</DashboardLayout>;
