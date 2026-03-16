import React, { useState } from "react";
import DashboardLayout from "@/Pages/DashboardLayout";
import { Head, router } from "@inertiajs/react";
import {
    Percent,
    DollarSign,
    TrendingUp,
    Search,
    ChevronLeft,
    ChevronRight,
} from "lucide-react";

const STATUS_COLORS = {
    confirmed:   { bg: "#eff6ff", color: "#1d4ed8" },
    checked_in:  { bg: "#f0fdf4", color: "#15803d" },
    checked_out: { bg: "#f0fdf4", color: "#15803d" },
    cancelled:   { bg: "#fef2f2", color: "#b91c1c" },
    pending:     { bg: "#fffbeb", color: "#b45309" },
};

const SummaryCard = ({ label, value, Icon }) => (
    <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
        <div className="p-2.5 rounded-xl inline-block mb-3" style={{ backgroundColor: "#132B45" }}>
            <Icon size={20} color="#C9A24D" />
        </div>
        <p className="text-sm font-medium" style={{ color: "#2A2A2A", opacity: 0.6 }}>{label}</p>
        <h3 className="text-2xl font-extrabold mt-1 tracking-tight" style={{ color: "#0B1F33" }}>{value}</h3>
    </div>
);

export default function Comisiones({ commissions, filters, summary }) {
    const [search, setSearch] = useState(filters.search || "");

    const applyFilters = () => {
        router.get("/admin/finance/commissions", { search }, { preserveScroll: true, preserveState: true });
    };

    const goToPage = (url) => { if (url) router.visit(url); };

    return (
        <div className="p-6 sm:p-8 min-h-screen">
            <Head title="Comisiones de la Plataforma" />

            <div className="mb-8">
                <h1 className="text-2xl font-extrabold tracking-tight" style={{ color: "#0B1F33" }}>
                    Comisiones <span style={{ color: "#C9A24D" }}>.</span>
                </h1>
                <p className="text-sm mt-0.5" style={{ color: "#2A2A2A", opacity: 0.5 }}>
                    Ingresos por comisión sobre reservas procesadas
                </p>
            </div>

            {/* Summary Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 mb-8">
                <SummaryCard label="Total Comisionado" value={summary.totalCommissions} Icon={DollarSign} />
                <SummaryCard label="Revenue Total" value={summary.totalRevenue} Icon={TrendingUp} />
                <SummaryCard label="Tasa Promedio" value={summary.commissionRate} Icon={Percent} />
            </div>

            {/* Search */}
            <div className="bg-white rounded-2xl p-4 border border-gray-100 shadow-sm mb-6 flex flex-wrap gap-3 items-end">
                <div className="flex-1 min-w-[200px]">
                    <label className="text-xs font-semibold text-gray-500 mb-1 block">Buscar propiedad o huésped</label>
                    <div className="relative">
                        <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                        <input
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            onKeyDown={(e) => e.key === "Enter" && applyFilters()}
                            placeholder="Buscar..."
                            className="w-full pl-9 pr-4 py-2 text-sm border border-gray-200 rounded-xl outline-none focus:border-[#C9A24D] transition-colors"
                        />
                    </div>
                </div>
                <button
                    onClick={applyFilters}
                    className="flex items-center gap-2 px-4 py-2 text-sm font-bold text-white rounded-xl transition-all"
                    style={{ backgroundColor: "#132B45" }}
                    onMouseEnter={(e) => e.currentTarget.style.backgroundColor = "#C9A24D"}
                    onMouseLeave={(e) => e.currentTarget.style.backgroundColor = "#132B45"}
                >
                    <Search size={14} /> Buscar
                </button>
            </div>

            {/* Table */}
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead>
                            <tr style={{ backgroundColor: "#f9fafb" }}>
                                {["Código", "Huésped", "Propiedad", "Check-in/out", "Subtotal", "Comisión", "Estado"].map((h) => (
                                    <th key={h} className="px-5 py-3 text-[11px] font-bold uppercase tracking-wider" style={{ color: "#2A2A2A", opacity: 0.45 }}>
                                        {h}
                                    </th>
                                ))}
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-50">
                            {commissions.data.map((c) => {
                                const s = STATUS_COLORS[c.status] || { bg: "#f0f4f8", color: "#0B1F33" };
                                return (
                                    <tr key={c.id} className="hover:bg-gray-50/60 transition-colors">
                                        <td className="px-5 py-4">
                                            <span className="text-xs font-mono font-bold text-[#132B45]">{c.code}</span>
                                        </td>
                                        <td className="px-5 py-4">
                                            <span className="text-sm font-semibold" style={{ color: "#0B1F33" }}>{c.guest}</span>
                                        </td>
                                        <td className="px-5 py-4">
                                            <span className="text-sm" style={{ color: "#0B1F33" }}>{c.property}</span>
                                        </td>
                                        <td className="px-5 py-4">
                                            <p className="text-xs font-medium" style={{ color: "#0B1F33" }}>{c.check_in}</p>
                                            <p className="text-xs" style={{ color: "#2A2A2A", opacity: 0.5 }}>→ {c.check_out}</p>
                                        </td>
                                        <td className="px-5 py-4">
                                            <span className="text-sm text-gray-600">{c.subtotal}</span>
                                        </td>
                                        <td className="px-5 py-4">
                                            <span className="text-sm font-bold text-green-600">{c.platform_fee}</span>
                                        </td>
                                        <td className="px-5 py-4">
                                            <span className="inline-block text-xs font-bold px-2.5 py-1 rounded-full" style={{ backgroundColor: s.bg, color: s.color }}>
                                                {c.status}
                                            </span>
                                        </td>
                                    </tr>
                                );
                            })}
                            {commissions.data.length === 0 && (
                                <tr>
                                    <td colSpan="7" className="px-6 py-10 text-center text-sm text-gray-400">
                                        No hay comisiones registradas
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>

                {/* Pagination */}
                {(commissions.prev_page_url || commissions.next_page_url) && (
                    <div className="px-6 py-4 border-t border-gray-50 flex items-center justify-between">
                        <p className="text-xs text-gray-500">
                            Mostrando {commissions.from}–{commissions.to} de {commissions.total} registros
                        </p>
                        <div className="flex gap-2">
                            <button onClick={() => goToPage(commissions.prev_page_url)} disabled={!commissions.prev_page_url} className="p-2 rounded-lg border border-gray-200 disabled:opacity-40">
                                <ChevronLeft size={14} />
                            </button>
                            <button onClick={() => goToPage(commissions.next_page_url)} disabled={!commissions.next_page_url} className="p-2 rounded-lg border border-gray-200 disabled:opacity-40">
                                <ChevronRight size={14} />
                            </button>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}

Comisiones.layout = (page) => <DashboardLayout>{page}</DashboardLayout>;
