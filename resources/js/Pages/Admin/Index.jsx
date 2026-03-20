import React from "react";
import DashboardLayout from "@/Pages/DashboardLayout";
import { Head, Link } from "@inertiajs/react";
import {
    TrendingUp,
    TrendingDown,
    Wallet,
    CalendarCheck,
    UserPlus,
    Users,
    CheckCircle,
    XCircle,
    Clock,
    AlertTriangle,
    Receipt,
    ChevronRight,
    ArrowUpRight,
    Download,
} from "lucide-react";
import {
    BarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer,
    Cell,
    PieChart,
    Pie
} from "recharts";

// ─── Componentes ─────────────────────────────────────────────────────────────

const iconMap = {
    user: UserPlus,
    receipt: Receipt,
    alert: AlertTriangle,
    users: Users
};

const colorMap = {
    user: { color: "#1d4ed8", bg: "#eff6ff" },
    receipt: { color: "#15803d", bg: "#f0fdf4" },
    alert: { color: "#b45309", bg: "#fffbeb" },
    users: { color: "#0B1F33", bg: "#f0f4f8" },
};

const STATUS_COLORS = {
    confirmed: "#C9A24D",
    checked_out: "#15803d",
    cancelled: "#b91c1c",
    pending: "#132B45",
};

const StatCard = ({ label, value, change, up, icon: Icon, isCurrency }) => (
    <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
        <div className="flex items-start justify-between mb-4">
            <div
                className="p-3 rounded-xl shadow-inner"
                style={{ backgroundColor: "#132B45" }}
            >
                <Icon size={22} color="#C9A24D" />
            </div>
            <span
                className="text-xs font-bold flex items-center gap-1 px-3 py-1.5 rounded-full shadow-sm"
                style={
                    up
                        ? { color: "#15803d", backgroundColor: "#f0fdf4" }
                        : { color: "#b91c1c", backgroundColor: "#fef2f2" }
                }
            >
                {up ? <TrendingUp size={12} /> : <TrendingDown size={12} />}
                {change}
            </span>
        </div>
        <p
            className="text-sm font-semibold uppercase tracking-wider mb-1"
            style={{ color: "#64748b" }}
        >
            {label}
        </p>
        <h3
            className="text-3xl font-black tracking-tight"
            style={{ color: "#0B1F33" }}
        >
            {isCurrency ? `S/ ${value.toLocaleString()}` : value.toLocaleString()}
        </h3>
    </div>
);

export default function Index({ stats, chartBars, pendingProperties, recentActivity, statusDistribution }) {
    const statsArray = [
        {
            label: "Ingresos Totales",
            value: stats.ingresosTotales,
            change: "Mensual",
            up: true,
            icon: Wallet,
            isCurrency: true,
        },
        {
            label: "Total Reservas",
            value: stats.totalReservas,
            change: "Histórico",
            up: true,
            icon: CalendarCheck,
        },
        {
            label: "Nuevos Anfitriones",
            value: stats.nuevosAnfitriones,
            change: "Últimos 30d",
            up: true,
            icon: UserPlus,
        },
        {
            label: "Usuarios Activos",
            value: stats.usuariosActivos,
            change: "Registrados",
            up: true,
            icon: Users,
        },
    ];

    const pieData = statusDistribution.map(item => ({
        name: item.status,
        value: item.count,
        color: STATUS_COLORS[item.status] || "#cbd5e1"
    }));

    return (
        <div className="p-6 sm:p-8 min-h-screen bg-[#f8fafc]">
            <Head title="Dashboard Admin" />

            {/* Page header */}
            <div className="mb-10 flex items-center justify-between">
                <div>
                    <h1
                        className="text-3xl font-black tracking-tight"
                        style={{ color: "#0B1F33" }}
                    >
                        Hola, Admin <span style={{ color: "#C9A24D" }}>.</span>
                    </h1>
                    <p
                        className="text-slate-500 font-medium mt-1"
                    >
                        Aquí tienes el resumen ejecutivo de hoy.
                    </p>
                </div>
                <div className="flex gap-3">
                    <Link 
                        href="/admin/finance/reports"
                        className="bg-white border text-sm font-bold px-5 py-2.5 rounded-xl shadow-sm hover:bg-slate-50 transition-colors flex items-center gap-2"
                    >
                        <Download size={16} />
                        Descargar Reporte
                    </Link>
                    <Link 
                        href="/admin/settings/general"
                        className="font-bold px-5 py-2.5 rounded-xl shadow-lg shadow-brand-primary/20 hover:scale-[1.02] active:scale-95 transition-all text-sm"
                        style={{ backgroundColor: '#132B45', color: '#C9A24D' }}
                    >
                        Nueva Configuración
                    </Link>
                </div>
            </div>

            {/* ── Stats ── */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
                {statsArray.map((s) => (
                    <StatCard key={s.label} {...s} />
                ))}
            </div>

            {/* ── Charts Grid ── */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-10">
                {/* Revenue Growth (Recharts) */}
                <div className="lg:col-span-2 bg-white rounded-2xl p-8 border border-gray-100 shadow-sm">
                    <div className="flex items-center justify-between mb-8">
                        <div>
                            <h2 className="text-lg font-black text-slate-800">
                                Crecimiento de Ingresos
                            </h2>
                            <p className="text-sm text-slate-500 font-medium mt-1">
                                Volumen mensual de comisiones (Plataforma)
                            </p>
                        </div>
                        <select
                            className="text-sm font-bold px-4 py-2 rounded-xl border bg-slate-50 outline-none"
                            style={{ color: "#0B1F33" }}
                        >
                            <option>Últimos 12 meses</option>
                            <option>Año 2024</option>
                        </select>
                    </div>

                    <div style={{ height: 320, width: "100%" }}>
                        <ResponsiveContainer>
                            <BarChart data={chartBars}>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                                <XAxis 
                                    dataKey="month" 
                                    axisLine={false} 
                                    tickLine={false} 
                                    tick={{ fill: '#64748b', fontSize: 12, fontWeight: 600 }}
                                    dy={10}
                                />
                                <YAxis 
                                    hide 
                                />
                                <Tooltip 
                                    cursor={{ fill: '#f8fafc', radius: 8 }}
                                    content={({ active, payload }) => {
                                        if (active && payload && payload.length) {
                                            return (
                                                <div className="bg-[#0B1F33] text-white p-4 rounded-xl shadow-2xl border border-white/10">
                                                    <p className="text-xs font-bold uppercase tracking-wider opacity-60 mb-1">{payload[0].payload.month}</p>
                                                    <p className="text-lg font-black tracking-tight">S/ {payload[0].value.toLocaleString()}</p>
                                                </div>
                                            );
                                        }
                                        return null;
                                    }}
                                />
                                <Bar 
                                    dataKey="total" 
                                    fill="#132B45" 
                                    radius={[8, 8, 0, 0]}
                                    barSize={40}
                                >
                                    {chartBars.map((entry, index) => (
                                        <Cell 
                                            key={`cell-${index}`} 
                                            fill={entry.total === Math.max(...chartBars.map(b => b.total)) ? '#C9A24D' : '#132B45'} 
                                            fillOpacity={0.8}
                                        />
                                    ))}
                                </Bar>
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                {/* Status Distribution (PieChart) */}
                <div className="bg-white rounded-2xl p-8 border border-gray-100 shadow-sm">
                    <h2 className="text-lg font-black text-slate-800 mb-2">
                        Reservas por Estado
                    </h2>
                    <p className="text-sm text-slate-500 font-medium mb-8">
                        Distribución total histórica
                    </p>

                    <div style={{ height: 260, width: "100%" }}>
                        <ResponsiveContainer>
                            <PieChart>
                                <Pie
                                    data={pieData}
                                    innerRadius={70}
                                    outerRadius={100}
                                    paddingAngle={8}
                                    dataKey="value"
                                    stroke="none"
                                >
                                    {pieData.map((entry, index) => (
                                        <Cell key={`cell-${index}`} fill={entry.color} />
                                    ))}
                                </Pie>
                                <Tooltip 
                                    content={({ active, payload }) => {
                                        if (active && payload && payload.length) {
                                            return (
                                                <div className="bg-white p-3 rounded-lg shadow-xl border text-xs font-bold">
                                                    <span className="capitalize">{payload[0].name}</span>: {payload[0].value}
                                                </div>
                                            );
                                        }
                                        return null;
                                    }}
                                />
                            </PieChart>
                        </ResponsiveContainer>
                    </div>

                    <div className="space-y-3 mt-4">
                        {pieData.map((item, i) => (
                            <div key={i} className="flex items-center justify-between">
                                <div className="flex items-center gap-2">
                                    <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: item.color }} />
                                    <span className="text-xs font-bold text-slate-600 capitalize">{item.name}</span>
                                </div>
                                <span className="text-xs font-black text-slate-900">{item.value}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* ── Bottom grid ── */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Property Approval Queue */}
                <div className="lg:col-span-2 bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
                    <div className="px-6 py-4 border-b border-gray-50 flex items-center justify-between">
                        <h2
                            className="text-base font-bold"
                            style={{ color: "#0B1F33" }}
                        >
                            Cola de Aprobación
                        </h2>
                        <Link
                            href="#"
                            className="text-xs font-bold flex items-center gap-1 transition-opacity hover:opacity-70"
                            style={{ color: "#C9A24D" }}
                        >
                            Ver todo <ArrowUpRight size={13} />
                        </Link>
                    </div>

                    <div className="overflow-x-auto">
                        <table className="w-full text-left">
                            <thead>
                                <tr style={{ backgroundColor: "#f9fafb" }}>
                                    {[
                                        "Propiedad",
                                        "Anfitrión",
                                        "Ubicación",
                                        "Acciones",
                                    ].map((h, i) => (
                                        <th
                                            key={h}
                                            className={`px-6 py-3 text-[11px] font-bold uppercase tracking-wider ${i === 3 ? "text-right" : ""}`}
                                            style={{
                                                color: "#2A2A2A",
                                                opacity: 0.45,
                                            }}
                                        >
                                            {h}
                                        </th>
                                    ))}
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-50">
                                {pendingProperties.map((prop) => (
                                    <tr
                                        key={prop.id}
                                        className="hover:bg-gray-50/60 transition-colors group"
                                    >
                                        <td className="px-6 py-4">
                                            <div className="flex items-center gap-3">
                                                <div
                                                    className="w-10 h-10 rounded-xl flex items-center justify-center text-base font-bold text-white flex-shrink-0"
                                                    style={{
                                                        backgroundColor:
                                                            "#132B45",
                                                    }}
                                                >
                                                    {prop.name.charAt(0)}
                                                </div>
                                                <div>
                                                    <p
                                                        className="text-sm font-semibold"
                                                        style={{
                                                            color: "#0B1F33",
                                                        }}
                                                    >
                                                        {prop.name}
                                                    </p>
                                                    <p
                                                        className="text-[11px]"
                                                        style={{
                                                            color: "#2A2A2A",
                                                            opacity: 0.5,
                                                        }}
                                                    >
                                                        Agregado {prop.date}
                                                    </p>
                                                </div>
                                            </div>
                                        </td>
                                        <td
                                            className="px-6 py-4 text-sm"
                                            style={{ color: "#2A2A2A" }}
                                        >
                                            {prop.host}
                                        </td>
                                        <td
                                            className="px-6 py-4 text-sm"
                                            style={{ color: "#2A2A2A" }}
                                        >
                                            {prop.location}
                                        </td>
                                        <td className="px-6 py-4">
                                            <div className="flex justify-end gap-2">
                                                <button
                                                    className="flex items-center gap-1 text-xs font-bold px-3 py-1.5 rounded-lg text-white transition-all"
                                                    style={{
                                                        backgroundColor:
                                                            "#C9A24D",
                                                    }}
                                                    onMouseEnter={(e) =>
                                                        (e.currentTarget.style.backgroundColor =
                                                            "#E2C17D")
                                                    }
                                                    onMouseLeave={(e) =>
                                                        (e.currentTarget.style.backgroundColor =
                                                            "#C9A24D")
                                                    }
                                                >
                                                    <CheckCircle size={12} />{" "}
                                                    Aprobar
                                                </button>
                                                <button
                                                    className="flex items-center gap-1 text-xs font-bold px-3 py-1.5 rounded-lg transition-all"
                                                    style={{
                                                        backgroundColor:
                                                            "#fef2f2",
                                                        color: "#b91c1c",
                                                    }}
                                                    onMouseEnter={(e) =>
                                                        (e.currentTarget.style.backgroundColor =
                                                            "#fee2e2")
                                                    }
                                                    onMouseLeave={(e) =>
                                                        (e.currentTarget.style.backgroundColor =
                                                            "#fef2f2")
                                                    }
                                                >
                                                    <XCircle size={12} />{" "}
                                                    Rechazar
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>

                {/* Recent Activity */}
                <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
                    <div className="px-6 py-4 border-b border-gray-50">
                        <h2
                            className="text-base font-bold"
                            style={{ color: "#0B1F33" }}
                        >
                            Actividad Reciente
                        </h2>
                    </div>
                    <div className="p-6 space-y-5">
                        {recentActivity.map((item, i) => {
                            const Icon = iconMap[item.iconType] || Clock;
                            const colors = colorMap[item.iconType] || { color: "#0B1F33", bg: "#f0f4f8" };
                            return (
                                <div key={i} className="flex gap-3 items-start">
                                    <div
                                        className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0"
                                        style={{ backgroundColor: colors.bg }}
                                    >
                                        <Icon size={14} color={colors.color} />
                                    </div>
                                    <div className="min-w-0">
                                        <p
                                            className="text-sm leading-snug"
                                            style={{ color: "#2A2A2A" }}
                                        >
                                            {item.text}{" "}
                                            <span
                                                className="font-bold"
                                                style={{ color: "#0B1F33" }}
                                            >
                                                {item.bold}
                                            </span>{" "}
                                            {item.suffix}
                                        </p>
                                        <p
                                            className="text-[11px] mt-0.5 flex items-center gap-1"
                                            style={{
                                                color: "#2A2A2A",
                                                opacity: 0.45,
                                            }}
                                        >
                                            <Clock size={10} /> {item.time}
                                        </p>
                                    </div>
                                </div>
                            );
                        })}

                        <button
                            className="w-full py-2.5 rounded-xl border text-xs font-bold transition-all mt-2"
                            style={{
                                borderColor: "#e5e7eb",
                                color: "#0B1F33",
                                backgroundColor: "transparent",
                            }}
                            onMouseEnter={(e) =>
                                (e.currentTarget.style.backgroundColor =
                                    "#f9fafb")
                            }
                            onMouseLeave={(e) =>
                                (e.currentTarget.style.backgroundColor =
                                    "transparent")
                            }
                        >
                            Cargar más actividad
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}

Index.layout = (page) => <DashboardLayout>{page}</DashboardLayout>;
