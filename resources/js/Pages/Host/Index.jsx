import React from "react";
import DashboardLayout from "../DashboardLayout";
import { Head, Link, router } from "@inertiajs/react";
import {
    Wallet,
    Building,
    CalendarCheck,
    Star,
    CheckCircle,
    XCircle,
    Clock,
    ChevronRight,
    ArrowUpRight,
} from "lucide-react";

// ─── Componentes ─────────────────────────────────────────────────────────────

const StatCard = ({ label, value, change, up, icon: Icon }) => (
    <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
        <div className="flex items-start justify-between mb-4">
            <div
                className="p-2.5 rounded-xl"
                style={{ backgroundColor: "#132B45" }}
            >
                <Icon size={20} color="#C9A24D" />
            </div>
        </div>
        <p
            className="text-sm font-medium"
            style={{ color: "#2A2A2A", opacity: 0.6 }}
        >
            {label}
        </p>
        <h3
            className="text-2xl font-extrabold mt-1 tracking-tight"
            style={{ color: "#0B1F33" }}
        >
            {value}
        </h3>
    </div>
);

export default function Index({ stats, upcomingReservations, recentReviews }) {
    const statsArray = [
        {
            label: "Saldo Disponible",
            value: stats.balance,
            icon: Wallet,
        },
        {
            label: "Propiedades",
            value: stats.totalProperties,
            icon: Building,
        },
        {
            label: "Reservas Activas",
            value: stats.activeReservations,
            icon: CalendarCheck,
        },
        {
            label: "Calificación",
            value: stats.avgRating,
            icon: Star,
        },
    ];

    return (
        <div className="p-6 sm:p-8 min-h-screen">
            <Head title="Dashboard Anfitrión" />

            {/* Page header */}
            <div className="mb-8 flex items-center justify-between">
                <div>
                    <h1
                        className="text-2xl font-extrabold tracking-tight"
                        style={{ color: "#0B1F33" }}
                    >
                        Panel de Anfitrión <span style={{ color: "#C9A24D" }}>.</span>
                    </h1>
                    <p
                        className="text-sm mt-0.5"
                        style={{ color: "#2A2A2A", opacity: 0.5 }}
                    >
                        Gestiona tus propiedades y ganancias
                    </p>
                </div>
            </div>

            {/* ── Stats ── */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-8">
                {statsArray.map((s) => (
                    <StatCard key={s.label} {...s} />
                ))}
            </div>

            {/* ── Bottom grid ── */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                
                {/* Upcoming Reservations */}
                <div className="lg:col-span-2 bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
                    <div className="px-6 py-4 border-b border-gray-50 flex items-center justify-between">
                        <h2
                            className="text-base font-bold"
                            style={{ color: "#0B1F33" }}
                        >
                            Próximas Reservas
                        </h2>
                    </div>

                    <div className="overflow-x-auto">
                        <table className="w-full text-left">
                            <thead>
                                <tr style={{ backgroundColor: "#f9fafb" }}>
                                    {[
                                        "Huésped",
                                        "Propiedad",
                                        "Fechas",
                                        "Acciones",
                                    ].map((h, i) => (
                                        <th
                                            key={h}
                                            className="px-6 py-3 text-[11px] font-bold uppercase tracking-wider"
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
                                {upcomingReservations.map((res) => (
                                    <tr
                                        key={res.id}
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
                                                    {res.guest.charAt(0)}
                                                </div>
                                                <div>
                                                    <p
                                                        className="text-sm font-semibold"
                                                        style={{
                                                            color: "#0B1F33",
                                                        }}
                                                    >
                                                        {res.guest}
                                                    </p>
                                                    <p
                                                        className="text-[11px]"
                                                        style={{
                                                            color: "#2A2A2A",
                                                            opacity: 0.5,
                                                        }}
                                                    >
                                                        {res.status === 'pending' ? '🕒 Pendiente' : '✅ Confirmada'} 
                                                        {res.arrival_time && ` · Llegada: ${res.arrival_time}`}
                                                        {res.phone && ` · 📱 ${res.phone}`}
                                                    </p>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4">
                                            <p className="text-sm font-medium" style={{ color: "#0B1F33" }}>{res.property}</p>
                                            <p className="text-xs" style={{ color: "#2A2A2A", opacity: 0.6 }}>{res.room}</p>
                                        </td>
                                        <td className="px-6 py-4">
                                            <p className="text-sm font-medium" style={{ color: "#0B1F33" }}>{res.check_in}</p>
                                            <p className="text-xs" style={{ color: "#2A2A2A", opacity: 0.6 }}>hasta {res.check_out}</p>
                                        </td>
                                        <td className="px-6 py-4">
                                            <div className="flex items-center gap-2">
                                                {res.status === 'pending' && (
                                                    <div className="flex gap-1">
                                                        <button 
                                                            onClick={() => router.post(route('host.reservations.accept', res.id))}
                                                            className="p-1.5 bg-emerald-50 text-emerald-600 rounded-lg hover:bg-emerald-100 transition-colors"
                                                            title="Aceptar"
                                                        >
                                                            <CheckCircle size={16} />
                                                        </button>
                                                        <button 
                                                            onClick={() => {
                                                                const reason = prompt("Motivo de rechazo:");
                                                                if(reason) router.post(route('host.reservations.reject', res.id), { reason });
                                                            }}
                                                            className="p-1.5 bg-rose-50 text-rose-600 rounded-lg hover:bg-rose-100 transition-colors"
                                                            title="Rechazar"
                                                        >
                                                            <XCircle size={16} />
                                                        </button>
                                                    </div>
                                                )}
                                                {res.status === 'confirmed' && (
                                                    <button 
                                                        onClick={() => {
                                                            if(confirm("¿Confirmas llegada?")) router.post(route('host.reservations.arrived', res.id));
                                                        }}
                                                        className="px-3 py-1.5 bg-brand-primary text-brand-gold text-[10px] font-bold rounded-lg hover:brightness-110 transition-all flex items-center gap-1"
                                                    >
                                                        <CheckCircle size={12} /> LLEGÓ
                                                    </button>
                                                )}
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                                {upcomingReservations.length === 0 && (
                                    <tr>
                                        <td colSpan="4" className="px-6 py-8 text-center text-sm text-gray-500">
                                            No hay reservas próximas
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>

                {/* Recent Reviews */}
                <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
                    <div className="px-6 py-4 border-b border-gray-50">
                        <h2
                            className="text-base font-bold"
                            style={{ color: "#0B1F33" }}
                        >
                            Reseñas Recientes
                        </h2>
                    </div>
                    <div className="p-6 space-y-5">
                        {recentReviews.map((review) => (
                            <div key={review.id} className="flex gap-3 items-start border-b border-gray-50 pb-4 last:border-0 last:pb-0">
                                <div className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 bg-blue-50">
                                    <Star size={14} color="#C9A24D" />
                                </div>
                                <div className="min-w-0">
                                    <div className="flex items-center justify-between">
                                        <p className="text-sm font-bold" style={{ color: "#0B1F33" }}>
                                            {review.guest}
                                        </p>
                                        <p className="text-xs font-semibold text-yellow-600">
                                            {review.rating}/5
                                        </p>
                                    </div>
                                    <p className="text-xs font-semibold mt-1" style={{ color: "#2A2A2A", opacity: 0.8 }}>
                                        {review.property}
                                    </p>
                                    <p className="text-sm mt-1" style={{ color: "#2A2A2A", opacity: 0.6 }}>
                                        "{review.comment}"
                                    </p>
                                    <p
                                        className="text-[11px] mt-2 flex items-center gap-1"
                                        style={{ color: "#2A2A2A", opacity: 0.45 }}
                                    >
                                        <Clock size={10} /> {review.date}
                                    </p>
                                </div>
                            </div>
                        ))}
                        {recentReviews.length === 0 && (
                            <p className="text-center text-sm text-gray-500 py-4">No hay reseñas recientes</p>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}

Index.layout = (page) => <DashboardLayout>{page}</DashboardLayout>;
