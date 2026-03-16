import React, { useState } from "react";
import DashboardLayout from "@/Pages/DashboardLayout";
import { Head, router } from "@inertiajs/react";
import {
    Bell,
    Check,
    CheckCheck,
    CalendarDays,
    Users,
    TrendingUp,
    Building2,
    Star,
    Wallet,
    AlertCircle,
    Info,
} from "lucide-react";

const ICON_MAP = {
    reservation:  { Icon: CalendarDays, color: "#C9A24D",  bg: "#FFF9E6" },
    review:       { Icon: Star,         color: "#f59e0b",  bg: "#fffbeb" },
    user:         { Icon: Users,        color: "#3b82f6",  bg: "#eff6ff" },
    balance:      { Icon: Wallet,       color: "#10b981",  bg: "#f0fdf4" },
    property:     { Icon: Building2,    color: "#f97316",  bg: "#fff7ed" },
    report:       { Icon: TrendingUp,   color: "#8b5cf6",  bg: "#f5f3ff" },
    warning:      { Icon: AlertCircle,  color: "#ef4444",  bg: "#fef2f2" },
    default:      { Icon: Info,         color: "#6b7280",  bg: "#f9fafb" },
};

export default function NotificationsIndex({ notifications, unreadCount }) {
    const getIcon = (type) => ICON_MAP[type] || ICON_MAP.default;

    const markAllRead = () => {
        router.post("/notifications/mark-all-read", {}, { preserveScroll: true });
    };

    const markRead = (id) => {
        router.post(`/notifications/${id}/mark-read`, {}, { preserveScroll: true });
    };

    const goToPage = (url) => { if (url) router.visit(url); };

    return (
        <div className="p-6 sm:p-8 min-h-screen">
            <Head title="Notificaciones" />

            {/* Header */}
            <div className="mb-8 flex flex-wrap items-start justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-extrabold tracking-tight flex items-center gap-3" style={{ color: "#0B1F33" }}>
                        <div className="p-2 rounded-xl" style={{ backgroundColor: "#132B45" }}>
                            <Bell size={20} color="#C9A24D" />
                        </div>
                        Notificaciones
                        {unreadCount > 0 && (
                            <span className="text-sm font-bold px-2.5 py-0.5 rounded-full text-white" style={{ backgroundColor: "#F16E22" }}>
                                {unreadCount} nuevas
                            </span>
                        )}
                    </h1>
                    <p className="text-sm mt-1 ml-12" style={{ color: "#2A2A2A", opacity: 0.5 }}>
                        Historial completo de actividad y alertas
                    </p>
                </div>
                {unreadCount > 0 && (
                    <button
                        onClick={markAllRead}
                        className="flex items-center gap-2 px-4 py-2 text-sm font-bold text-white rounded-xl transition-all"
                        style={{ backgroundColor: "#132B45" }}
                        onMouseEnter={(e) => e.currentTarget.style.backgroundColor = "#C9A24D"}
                        onMouseLeave={(e) => e.currentTarget.style.backgroundColor = "#132B45"}
                    >
                        <CheckCheck size={15} /> Marcar todas como leídas
                    </button>
                )}
            </div>

            {/* Notifications list */}
            <div className="space-y-3">
                {notifications.data.map((n) => {
                    const { Icon, color, bg } = getIcon(n.type);
                    return (
                        <div
                            key={n.id}
                            className={`bg-white rounded-2xl border shadow-sm transition-all ${n.is_read ? "border-gray-100 opacity-75" : "border-[#C9A24D]/30 shadow-[#C9A24D]/5"}`}
                        >
                            <div className="flex items-start gap-4 p-5">
                                {/* Icon */}
                                <div
                                    className="w-11 h-11 rounded-xl flex items-center justify-center shrink-0 border"
                                    style={{ backgroundColor: bg, borderColor: color + "30" }}
                                >
                                    <Icon size={20} style={{ color }} />
                                </div>

                                {/* Content */}
                                <div className="flex-1 min-w-0">
                                    <div className="flex items-start justify-between gap-3">
                                        <div>
                                            <p className={`text-sm font-bold leading-tight ${n.is_read ? "text-gray-600" : "text-[#0B1F33]"}`}>
                                                {n.title}
                                            </p>
                                            <p className="text-sm text-gray-500 mt-0.5 leading-snug">{n.body}</p>
                                        </div>
                                        <div className="flex items-center gap-2 shrink-0">
                                            {!n.is_read && (
                                                <span className="w-2 h-2 rounded-full shrink-0" style={{ backgroundColor: "#F16E22" }} />
                                            )}
                                        </div>
                                    </div>
                                    <div className="flex items-center justify-between mt-2">
                                        <span className="text-xs text-gray-400" title={n.date_full}>{n.date}</span>
                                        <div className="flex items-center gap-2">
                                            {n.action_url && (
                                                <a
                                                    href={n.action_url}
                                                    className="text-xs font-semibold hover:underline"
                                                    style={{ color: "#4A90E2" }}
                                                >
                                                    Ver detalles →
                                                </a>
                                            )}
                                            {!n.is_read && (
                                                <button
                                                    onClick={() => markRead(n.id)}
                                                    className="flex items-center gap-1 text-xs font-semibold text-gray-400 hover:text-green-600 transition-colors"
                                                >
                                                    <Check size={12} /> Marcar leída
                                                </button>
                                            )}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    );
                })}

                {notifications.data.length === 0 && (
                    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-16 text-center">
                        <div className="w-14 h-14 rounded-2xl flex items-center justify-center mx-auto mb-4" style={{ backgroundColor: "#132B45" }}>
                            <Bell size={24} color="#C9A24D" />
                        </div>
                        <h3 className="text-base font-bold mb-1" style={{ color: "#0B1F33" }}>Sin notificaciones</h3>
                        <p className="text-sm text-gray-400">No hay notificaciones aún. ¡Todo en orden!</p>
                    </div>
                )}
            </div>

            {/* Pagination */}
            {(notifications.prev_page_url || notifications.next_page_url) && (
                <div className="mt-6 flex items-center justify-between">
                    <p className="text-xs text-gray-400">
                        Mostrando {notifications.from}–{notifications.to} de {notifications.total}
                    </p>
                    <div className="flex gap-2">
                        <button
                            onClick={() => goToPage(notifications.prev_page_url)}
                            disabled={!notifications.prev_page_url}
                            className="px-4 py-2 text-sm border border-gray-200 rounded-xl disabled:opacity-30 hover:bg-gray-50 font-medium transition-colors"
                        >
                            ← Anterior
                        </button>
                        <button
                            onClick={() => goToPage(notifications.next_page_url)}
                            disabled={!notifications.next_page_url}
                            className="px-4 py-2 text-sm border border-gray-200 rounded-xl disabled:opacity-30 hover:bg-gray-50 font-medium transition-colors"
                        >
                            Siguiente →
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
}

NotificationsIndex.layout = (page) => <DashboardLayout>{page}</DashboardLayout>;
