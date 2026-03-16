import React from "react";
import DashboardLayout from "@/Pages/DashboardLayout";
import { Head, Link } from "@inertiajs/react";
import {
    Wallet,
    ArrowUpCircle,
    ArrowDownCircle,
    ChevronLeft,
    ChevronRight,
} from "lucide-react";

export default function Descuentos({ transactions, balance }) {
    const goToPage = (url) => { if (url) window.location.href = url; };

    const totalDebits = transactions.data
        .filter((t) => !t.is_credit)
        .reduce((sum, t) => sum + parseFloat(t.amount), 0);

    return (
        <div className="p-6 sm:p-8 min-h-screen">
            <Head title="Historial de Descuentos" />

            {/* Header */}
            <div className="mb-8 flex flex-wrap items-start justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-extrabold tracking-tight" style={{ color: "#0B1F33" }}>
                        Historial de Descuentos <span style={{ color: "#C9A24D" }}>.</span>
                    </h1>
                    <p className="text-sm mt-0.5" style={{ color: "#2A2A2A", opacity: 0.5 }}>
                        Todos los movimientos en tu saldo
                    </p>
                </div>
                <Link
                    href="/host/balance"
                    className="flex items-center gap-2 px-4 py-2 text-sm font-bold text-white rounded-xl"
                    style={{ backgroundColor: "#132B45" }}
                >
                    <Wallet size={15} /> Ver saldo actual
                </Link>
            </div>

            {/* Summary */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-8">
                <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
                    <div className="p-2.5 rounded-xl inline-block mb-3" style={{ backgroundColor: "#132B45" }}>
                        <Wallet size={20} color="#C9A24D" />
                    </div>
                    <p className="text-sm font-medium text-gray-500">Saldo Actual</p>
                    <h3 className="text-2xl font-extrabold mt-1" style={{ color: "#0B1F33" }}>{balance}</h3>
                </div>
                <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
                    <div className="p-2.5 rounded-xl inline-block mb-3" style={{ backgroundColor: "#132B45" }}>
                        <ArrowDownCircle size={20} color="#C9A24D" />
                    </div>
                    <p className="text-sm font-medium text-gray-500">Descuentos (esta página)</p>
                    <h3 className="text-2xl font-extrabold mt-1 text-red-600">
                        S/ {totalDebits.toFixed(2)}
                    </h3>
                </div>
            </div>

            {/* Table */}
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead>
                            <tr style={{ backgroundColor: "#f9fafb" }}>
                                {["Tipo", "Monto", "Saldo Anterior", "Saldo Posterior", "Notas", "Fecha"].map((h) => (
                                    <th key={h} className="px-6 py-3 text-[11px] font-bold uppercase tracking-wider" style={{ color: "#2A2A2A", opacity: 0.45 }}>
                                        {h}
                                    </th>
                                ))}
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-50">
                            {transactions.data.map((t) => (
                                <tr key={t.id} className="hover:bg-gray-50/60 transition-colors">
                                    <td className="px-6 py-4">
                                        <span className={`inline-flex items-center gap-1.5 text-xs font-bold px-2.5 py-1 rounded-full ${t.is_credit ? "bg-green-50 text-green-700" : "bg-red-50 text-red-700"}`}>
                                            {t.is_credit ? <ArrowUpCircle size={11} /> : <ArrowDownCircle size={11} />}
                                            {t.type_label}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4">
                                        <span className={`text-sm font-bold ${t.is_credit ? "text-green-600" : "text-red-600"}`}>
                                            {t.is_credit ? "+" : "-"}S/ {t.amount}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4 text-sm text-gray-500">S/ {t.balance_before}</td>
                                    <td className="px-6 py-4">
                                        <span className="text-sm font-semibold" style={{ color: "#0B1F33" }}>S/ {t.balance_after}</span>
                                    </td>
                                    <td className="px-6 py-4 text-sm text-gray-400">{t.notes || "—"}</td>
                                    <td className="px-6 py-4 text-xs text-gray-400">{t.date}</td>
                                </tr>
                            ))}
                            {transactions.data.length === 0 && (
                                <tr>
                                    <td colSpan="6" className="px-6 py-12 text-center text-sm text-gray-400">
                                        No hay movimientos registrados aún
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>

                {/* Pagination */}
                {(transactions.prev_page_url || transactions.next_page_url) && (
                    <div className="px-6 py-4 border-t border-gray-50 flex items-center justify-between">
                        <p className="text-xs text-gray-400">
                            {transactions.from}–{transactions.to} de {transactions.total} registros
                        </p>
                        <div className="flex gap-2">
                            <button onClick={() => goToPage(transactions.prev_page_url)} disabled={!transactions.prev_page_url} className="p-2 rounded-lg border border-gray-200 disabled:opacity-30 hover:bg-gray-50">
                                <ChevronLeft size={14} />
                            </button>
                            <button onClick={() => goToPage(transactions.next_page_url)} disabled={!transactions.next_page_url} className="p-2 rounded-lg border border-gray-200 disabled:opacity-30 hover:bg-gray-50">
                                <ChevronRight size={14} />
                            </button>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}

Descuentos.layout = (page) => <DashboardLayout>{page}</DashboardLayout>;
