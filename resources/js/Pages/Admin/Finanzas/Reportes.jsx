import React, { useState } from "react";
import DashboardLayout from "@/Pages/DashboardLayout";
import { Head, router } from "@inertiajs/react";
import {
    BarChart3,
    DollarSign,
    Building,
    TrendingUp,
    Download,
    Calendar,
    Filter,
    ChevronDown,
    MapPin,
    ArrowUpRight,
    TrendingDown,
    Search
} from "lucide-react";
import {
    AreaChart,
    Area,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer,
    BarChart,
    Bar,
    Cell
} from "recharts";
import * as XLSX from "xlsx";

const SummaryCard = ({ label, value, Icon, color = "brand-primary", secondaryValue }) => (
    <div className="bg-white rounded-3xl p-8 border border-slate-100 shadow-sm hover:shadow-xl transition-all duration-500 group">
        <div className="flex justify-between items-start mb-6">
            <div className={`p-4 rounded-2xl bg-${color}/10 text-${color} group-hover:scale-110 transition-transform duration-500 shadow-inner`}
                style={{ backgroundColor: color === 'brand-primary' ? '#132B4515' : undefined, color: color === 'brand-primary' ? '#132B45' : undefined }}>
                <Icon size={24} />
            </div>
            {secondaryValue && (
                <div className="text-right">
                    <span className="text-xs font-black text-green-600 bg-green-50 px-2 py-1 rounded-lg">
                        {secondaryValue}
                    </span>
                </div>
            )}
        </div>
        <div>
            <p className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-2">{label}</p>
            <h3 className="text-4xl font-black text-slate-900 tracking-tighter">
                {typeof value === 'number' ? `S/ ${value.toLocaleString()}` : value}
            </h3>
        </div>
    </div>
);

export default function Reportes({ monthlyRevenue, topProperties, summary, filters }) {
    const [startDate, setStartDate] = useState(filters.start_date || "");
    const [endDate, setEndDate] = useState(filters.end_date || "");

    const handleFilter = () => {
        router.get(route('admin.finance.reports'), {
            start_date: startDate,
            end_date: endDate
        }, { preserveState: true });
    };

    const exportToExcel = () => {
        // Map data to Spanish headers
        const translatedData = monthlyRevenue.map(item => ({
            "Mes": item.month,
            "Ingresos Totales (S/)": item.revenue,
            "Comisiones (S/)": item.fees,
            "Nro. Reservas": item.reservations_count
        }));

        const ws = XLSX.utils.json_to_sheet(translatedData);
        const wb = XLSX.utils.book_new();
        XLSX.utils.book_append_sheet(wb, ws, "Reporte Mensual");

        // Add summary info in Spanish
        const summaryWs = XLSX.utils.json_to_sheet([
            { "Concepto": "Ingresos Brutos Totales", "Valor": `S/ ${summary.totalRevenue.toLocaleString()}` },
            { "Concepto": "Comisiones Recaudadas", "Valor": `S/ ${summary.totalFees.toLocaleString()}` },
            { "Concepto": "Total de Reservas", "Valor": summary.totalReservations },
            { "Concepto": "Periodo del Reporte", "Valor": summary.range },
            { "Concepto": "Fecha de Generación", "Valor": new Date().toLocaleDateString() },
        ]);
        XLSX.utils.book_append_sheet(wb, summaryWs, "Resumen General");

        XLSX.writeFile(wb, `Reporte_KovaGo_${summary.range.replace(/ /g, '_')}.xlsx`);
    };

    return (
        <div className="p-6 sm:p-10 min-h-screen bg-[#f8fafc]">
            <Head title="Reportes Financieros" />

            {/* Header section with Actions */}
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
                <div>
                    <h1 className="text-4xl font-black text-slate-900 tracking-tight">
                        Reportes <span className="text-brand-primary" style={{ color: '#C9A24D' }}>Financieros</span>
                    </h1>
                    <p className="text-slate-500 font-medium mt-2 flex items-center gap-2">
                        <Calendar size={16} /> {summary.range}
                    </p>
                </div>

                <div className="flex flex-wrap items-center gap-4">
                    <div className="flex items-center gap-3 bg-white p-2 border border-slate-200 rounded-2xl shadow-sm">
                        <div className="flex flex-col px-3">
                            <label className="text-[10px] font-black text-slate-400 uppercase">Inicio</label>
                            <input
                                type="date"
                                value={startDate}
                                onChange={(e) => setStartDate(e.target.value)}
                                className="text-sm font-bold border-none p-0 outline-none bg-transparent"
                            />
                        </div>
                        <div className="h-8 w-px bg-slate-100" />
                        <div className="flex flex-col px-3">
                            <label className="text-[10px] font-black text-slate-400 uppercase">Fin</label>
                            <input
                                type="date"
                                value={endDate}
                                onChange={(e) => setEndDate(e.target.value)}
                                className="text-sm font-bold border-none p-0 outline-none bg-transparent"
                            />
                        </div>
                        <button
                            onClick={handleFilter}
                            className="bg-brand-primary p-2.5 rounded-xl text-white hover:scale-105 transition-transform"
                            style={{ backgroundColor: '#132B45' }}
                        >
                            <Filter size={20} />
                        </button>
                    </div>

                    <button
                        onClick={exportToExcel}
                        className="flex items-center gap-2 px-6 py-4 bg-green-600 text-white font-black rounded-2xl shadow-lg shadow-green-200 hover:bg-green-700 transition-all hover:-translate-y-1 active:scale-95"
                    >
                        <Download size={20} />
                        EXPORTAR EXCEL
                    </button>
                </div>
            </div>

            {/* Main KPIs */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
                <SummaryCard
                    label="Ingresos  Total"
                    value={summary.totalRevenue}
                    Icon={DollarSign}
                    color="brand-primary"
                />
                <SummaryCard
                    label="Comisiones"
                    value={summary.totalFees}
                    Icon={TrendingUp}
                    color="green-600"
                    secondaryValue={`${summary.totalRevenue > 0 ? Math.round((summary.totalFees / summary.totalRevenue) * 100) : 0}% de revenue`}
                />
                <SummaryCard
                    label="Reservas"
                    value={summary.totalReservations}
                    Icon={Building}
                    color="blue-600"
                />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Evolution Chart (AreaChart) */}
                <div className="lg:col-span-2 bg-white rounded-3xl p-8 border border-slate-100 shadow-sm relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-64 h-64 bg-slate-50 rounded-full blur-3xl -mr-32 -mt-32 opacity-50" />

                    <div className="relative mb-10">
                        <h2 className="text-xl font-black text-slate-900">Evolución de Ingresos</h2>
                        <p className="text-sm text-slate-500 font-medium">Comparativa mensual entre Revenue y Comisiones</p>
                    </div>

                    <div style={{ height: 400, width: "100%" }} className="relative">
                        <ResponsiveContainer>
                            <AreaChart data={monthlyRevenue}>
                                <defs>
                                    <linearGradient id="colorRev" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="#132B45" stopOpacity={0.1} />
                                        <stop offset="95%" stopColor="#132B45" stopOpacity={0} />
                                    </linearGradient>
                                    <linearGradient id="colorFees" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="#C9A24D" stopOpacity={0.2} />
                                        <stop offset="95%" stopColor="#C9A24D" stopOpacity={0} />
                                    </linearGradient>
                                </defs>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                                <XAxis
                                    dataKey="month"
                                    axisLine={false}
                                    tickLine={false}
                                    tick={{ fill: "#64748b", fontSize: 11, fontWeight: 700 }}
                                    dy={15}
                                />
                                <YAxis
                                    axisLine={false}
                                    tickLine={false}
                                    tick={{ fill: "#64748b", fontSize: 11, fontWeight: 700 }}
                                    tickFormatter={(val) => `S/ ${val.toLocaleString()}`}
                                />
                                <Tooltip
                                    contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 20px 50px rgba(0,0,0,0.1)', padding: '16px' }}
                                    itemStyle={{ fontWeight: '800', fontSize: '14px' }}
                                />
                                <Area
                                    type="monotone"
                                    dataKey="revenue"
                                    stroke="#132B45"
                                    strokeWidth={4}
                                    fillOpacity={1}
                                    fill="url(#colorRev)"
                                    name="Ingresos  Total"
                                />
                                <Area
                                    type="monotone"
                                    dataKey="fees"
                                    stroke="#C9A24D"
                                    strokeWidth={4}
                                    fillOpacity={1}
                                    fill="url(#colorFees)"
                                    name="Comisión"
                                />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                {/* Top Performers */}
                <div className="bg-[#132B45] rounded-3xl p-8 text-white shadow-2xl relative overflow-hidden">
                    <div className="absolute bottom-0 left-0 w-full h-1 bg-[#C9A24D]" />

                    <div className="mb-8">
                        <h2 className="text-xl font-black tracking-tight">Top Propiedades</h2>
                        <p className="text-slate-400 text-sm font-medium mt-1">Líderes en generación de ingresos</p>
                    </div>

                    <div className="space-y-6">
                        {topProperties.map((p, i) => (
                            <div key={i} className="group cursor-pointer">
                                <div className="flex items-center justify-between mb-2">
                                    <div className="flex items-center gap-3">
                                        <div className={`w-8 h-8 rounded-lg flex items-center justify-center text-xs font-black ${i === 0 ? 'bg-[#C9A24D] text-[#132B45]' : 'bg-white/10 text-white'}`}>
                                            {i + 1}
                                        </div>
                                        <h4 className="font-bold text-sm truncate max-w-[120px]">{p.property}</h4>
                                    </div>
                                    <span className="font-black text-[#C9A24D]">S/ {p.total_revenue.toLocaleString()}</span>
                                </div>
                                <div className="w-full bg-white/5 h-1.5 rounded-full overflow-hidden">
                                    <div
                                        className="bg-[#C9A24D] h-full rounded-full transition-all duration-1000"
                                        style={{ width: `${(p.total_revenue / topProperties[0].total_revenue) * 100}%` }}
                                    />
                                </div>
                                <p className="text-[10px] text-slate-400 mt-2 font-bold uppercase tracking-wider">
                                    {p.total_reservations} Reservas Completadas
                                </p>
                            </div>
                        ))}
                        {topProperties.length === 0 && (
                            <div className="flex flex-col items-center justify-center py-20 text-slate-400">
                                <Search size={40} className="mb-4 opacity-20" />
                                <p className="text-xs font-bold uppercase tracking-widest">Sin datos en este rango</p>
                            </div>
                        )}
                    </div>

                    <button className="w-full mt-10 py-4 bg-white/10 rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-white/20 transition-all">
                        Ver Ranking Completo
                    </button>
                </div>
            </div>
        </div>
    );
}

Reportes.layout = (page) => <DashboardLayout>{page}</DashboardLayout>;
