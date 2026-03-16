import React, { useState } from "react";
import DashboardLayout from "@/Pages/DashboardLayout";
import { Head, router } from "@inertiajs/react";
import {
    TrendingUp,
    TrendingDown,
    ArrowUpCircle,
    ArrowDownCircle,
    Search,
    Filter,
    ChevronLeft,
    ChevronRight,
} from "lucide-react";

const TYPE_OPTIONS = [
    { value: "", label: "Todos los tipos" },
    { value: "recharge", label: "Recarga de saldo" },
    { value: "deduction", label: "Descuento por reserva" },
    { value: "refund", label: "Devolución" },
    { value: "adjustment", label: "Ajuste manual" },
    { value: "commission", label: "Comisión plataforma" },
];

const SummaryCard = ({ label, value, color, Icon }) => (
    <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
        <div className="flex items-start justify-between mb-3">
            <div className="p-2.5 rounded-xl" style={{ backgroundColor: "#132B45" }}>
                <Icon size={20} color="#C9A24D" />
            </div>
        </div>
        <p className="text-sm font-medium" style={{ color: "#2A2A2A", opacity: 0.6 }}>{label}</p>
        <h3 className="text-2xl font-extrabold mt-1 tracking-tight" style={{ color }}>{value}</h3>
    </div>
);

export default function Movimientos({ movements, filters, summary }) {
    const [search, setSearch] = useState(filters.search || "");
    const [type, setType] = useState(filters.type || "");

    const applyFilters = () => {
        router.get("/admin/finance/movements", { search, type }, { preserveScroll: true, preserveState: true });
    };

    const goToPage = (url) => { if (url) router.visit(url); };

    return (
        <div className="p-6 sm:p-8 min-h-screen">
            <Head title="Movimientos Financieros" />

            <div className="mb-8">
                <h1 className="text-2xl font-extrabold tracking-tight" style={{ color: "#0B1F33" }}>
                    Movimientos <span style={{ color: "#C9A24D" }}>.</span>
                </h1>
                <p className="text-sm mt-0.5" style={{ color: "#2A2A2A", opacity: 0.5 }}>
                    Historial completo de transacciones financieras
                </p>
            </div>

            {/* Summary Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 mb-8">
                <SummaryCard label="Total Créditos" value={summary.totalCredits} color="#15803d" Icon={TrendingUp} />
                <SummaryCard label="Total Débitos" value={summary.totalDebits} color="#b91c1c" Icon={TrendingDown} />
                <SummaryCard label="Balance Neto" value={summary.net} color="#0B1F33" Icon={ArrowUpCircle} />
            </div>

            {/* Filters */}
            <div className="bg-white rounded-2xl p-4 border border-gray-100 shadow-sm mb-6 flex flex-wrap gap-3 items-end">
                <div className="flex-1 min-w-[180px]">
                    <label className="text-xs font-semibold text-gray-500 mb-1 block">Buscar anfitrión</label>
                    <div className="relative">
                        <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                        <input
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            onKeyDown={(e) => e.key === "Enter" && applyFilters()}
                            placeholder="Nombre del anfitrión..."
                            className="w-full pl-9 pr-4 py-2 text-sm border border-gray-200 rounded-xl outline-none focus:border-[#C9A24D] transition-colors"
                        />
                    </div>
                </div>
                <div className="min-w-[180px]">
                    <label className="text-xs font-semibold text-gray-500 mb-1 block">Tipo</label>
                    <select
                        value={type}
                        onChange={(e) => setType(e.target.value)}
                        className="w-full px-3 py-2 text-sm border border-gray-200 rounded-xl outline-none focus:border-[#C9A24D] bg-white"
                    >
                        {TYPE_OPTIONS.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
                    </select>
                </div>
                <button
                    onClick={applyFilters}
                    className="flex items-center gap-2 px-4 py-2 text-sm font-bold text-white rounded-xl transition-all"
                    style={{ backgroundColor: "#132B45" }}
                    onMouseEnter={(e) => e.currentTarget.style.backgroundColor = "#C9A24D"}
                    onMouseLeave={(e) => e.currentTarget.style.backgroundColor = "#132B45"}
                >
                    <Filter size={14} /> Filtrar
                </button>
            </div>

            {/* Table */}
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead>
                            <tr style={{ backgroundColor: "#f9fafb" }}>
                                {["Anfitrión", "Tipo", "Monto", "Saldo Resultante", "Notas", "Fecha"].map((h) => (
                                    <th key={h} className="px-6 py-3 text-[11px] font-bold uppercase tracking-wider" style={{ color: "#2A2A2A", opacity: 0.45 }}>
                                        {h}
                                    </th>
                                ))}
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-50">
                            {movements.data.map((m) => (
                                <tr key={m.id} className="hover:bg-gray-50/60 transition-colors">
                                    <td className="px-6 py-4">
                                        <span className="text-sm font-semibold" style={{ color: "#0B1F33" }}>{m.host}</span>
                                    </td>
                                    <td className="px-6 py-4">
                                        <span className={`inline-flex items-center gap-1 text-xs font-bold px-2.5 py-1 rounded-full ${m.is_credit ? "bg-green-50 text-green-700" : "bg-red-50 text-red-700"}`}>
                                            {m.is_credit ? <ArrowUpCircle size={11} /> : <ArrowDownCircle size={11} />}
                                            {m.type_label}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4">
                                        <span className={`text-sm font-bold ${m.is_credit ? "text-green-600" : "text-red-600"}`}>
                                            {m.is_credit ? "+" : "-"}{m.amount}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4">
                                        <span className="text-sm font-medium" style={{ color: "#0B1F33" }}>{m.balance_after}</span>
                                    </td>
                                    <td className="px-6 py-4">
                                        <span className="text-sm" style={{ color: "#2A2A2A", opacity: 0.6 }}>{m.notes || "—"}</span>
                                    </td>
                                    <td className="px-6 py-4">
                                        <span className="text-xs text-gray-500">{m.date}</span>
                                    </td>
                                </tr>
                            ))}
                            {movements.data.length === 0 && (
                                <tr>
                                    <td colSpan="6" className="px-6 py-10 text-center text-sm text-gray-400">
                                        No hay movimientos registrados
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>

                {/* Pagination */}
                {(movements.prev_page_url || movements.next_page_url) && (
                    <div className="px-6 py-4 border-t border-gray-50 flex items-center justify-between">
                        <p className="text-xs text-gray-500">
                            Mostrando {movements.from}–{movements.to} de {movements.total} registros
                        </p>
                        <div className="flex gap-2">
                            <button
                                onClick={() => goToPage(movements.prev_page_url)}
                                disabled={!movements.prev_page_url}
                                className="p-2 rounded-lg border border-gray-200 disabled:opacity-40 hover:bg-gray-50 transition-colors"
                            >
                                <ChevronLeft size={14} />
                            </button>
                            <button
                                onClick={() => goToPage(movements.next_page_url)}
                                disabled={!movements.next_page_url}
                                className="p-2 rounded-lg border border-gray-200 disabled:opacity-40 hover:bg-gray-50 transition-colors"
                            >
                                <ChevronRight size={14} />
                            </button>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}

Movimientos.layout = (page) => <DashboardLayout>{page}</DashboardLayout>;
