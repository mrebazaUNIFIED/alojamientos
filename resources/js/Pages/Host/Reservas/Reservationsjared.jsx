import React, { useState } from "react";
import { router } from "@inertiajs/react";
import {
    Search,
    X,
    ChevronLeft,
    ChevronRight,
    SlidersHorizontal,
    BedDouble,
    User,
    Calendar,
    Hash,
    Banknote,
} from "lucide-react";

// ── Helpers ───────────────────────────────────────────────────────────────────
export const STATUS_CONFIG = {
    pending: {
        label: "Pendiente",
        color: "text-amber-600 bg-amber-50 border-amber-200",
    },
    confirmed: {
        label: "Confirmada",
        color: "text-blue-600 bg-blue-50 border-blue-200",
    },
    checked_in: {
        label: "En curso",
        color: "text-emerald-600 bg-emerald-50 border-emerald-200",
    },
    checked_out: {
        label: "Completada",
        color: "text-gray-500 bg-gray-50 border-gray-200",
    },
    cancelled: {
        label: "Cancelada",
        color: "text-red-500 bg-red-50 border-red-200",
    },
    rejected: {
        label: "Rechazada",
        color: "text-rose-600 bg-rose-50 border-rose-200",
    },
};

export function StatusBadge({ status }) {
    const cfg = STATUS_CONFIG[status] || STATUS_CONFIG.pending;
    return (
        <span
            className={`inline-flex items-center text-xs font-medium px-2.5 py-1 rounded-full border ${cfg.color}`}
        >
            {cfg.label}
        </span>
    );
}

export function formatDate(
    dateStr,
    opts = { day: "numeric", month: "short", year: "numeric" },
) {
    return new Date(dateStr).toLocaleDateString("es-PE", opts);
}

export function Avatar({ name }) {
    const initials = name
        .split(" ")
        .map((n) => n[0])
        .slice(0, 2)
        .join("")
        .toUpperCase();
    const colors = [
        "bg-brand-gold/20 text-brand-gold",
        "bg-blue-100 text-blue-700",
        "bg-emerald-100 text-emerald-700",
        "bg-rose-100 text-rose-700",
        "bg-violet-100 text-violet-700",
    ];
    return (
        <div
            className={`w-9 h-9 rounded-full flex items-center justify-center text-xs font-bold shrink-0 ${colors[name.charCodeAt(0) % colors.length]}`}
        >
            {initials}
        </div>
    );
}

// ── Reservation row ───────────────────────────────────────────────────────────
export function ReservationRow({ reservation, onView, extraCol }) {
    return (
        <tr className="hover:bg-brand-primary/[0.02] transition-colors border-b border-gray-50 last:border-0">
            <td className="px-5 py-3.5">
                <span className="text-xs font-mono font-semibold text-brand-gold bg-brand-gold/10 px-2 py-0.5 rounded">
                    {reservation.code}
                </span>
            </td>
            <td className="px-5 py-3.5">
                <div className="flex items-center gap-2.5">
                    <Avatar name={reservation.guest_name || reservation.guest.name} />
                    <div>
                        <p className="text-sm font-medium text-brand-primary">
                            {reservation.guest_name || reservation.guest.name}
                        </p>
                        <p className="text-xs text-gray-400">
                            {reservation.phone || reservation.guest.email}
                        </p>
                    </div>
                </div>
            </td>
            <td className="px-5 py-3.5">
                <p className="text-sm text-gray-600">
                    {reservation.property.name}
                </p>
                <p className="text-xs text-gray-400 flex items-center gap-1 mt-0.5">
                    <BedDouble size={11} className="text-brand-gold" />
                    {reservation.room_type.name}
                    {reservation.room &&
                        ` · Hab. ${reservation.room.room_number}`}
                </p>
            </td>
            <td className="px-5 py-3.5">
                <div className="flex items-center gap-1.5 text-xs text-gray-500">
                    <Calendar size={12} className="text-brand-gold shrink-0" />
                    <span>
                        {formatDate(reservation.check_in, {
                            day: "numeric",
                            month: "short",
                        })}
                    </span>
                    <span className="text-gray-300">→</span>
                    <span>
                        {formatDate(reservation.check_out, {
                            day: "numeric",
                            month: "short",
                        })}
                    </span>
                </div>
                <p className="text-xs text-gray-400 mt-0.5 pl-4">
                    {reservation.nights} noche
                    {reservation.nights > 1 ? "s" : ""}
                </p>
            </td>
            <td className="px-5 py-3.5">
                <p className="text-sm font-semibold text-brand-primary">
                    S/ {parseFloat(reservation.total).toFixed(2)}
                </p>
                <p className="text-xs text-gray-400">
                    {reservation.adults} adulto
                    {reservation.adults > 1 ? "s" : ""}
                    {reservation.children > 0 &&
                        `, ${reservation.children} niño${reservation.children > 1 ? "s" : ""}`}
                </p>
            </td>
            <td className="px-5 py-3.5">
                <StatusBadge status={reservation.status} />
            </td>
            {extraCol && (
                <td className="px-5 py-3.5">{extraCol(reservation)}</td>
            )}
            <td className="px-5 py-3.5">
                <div className="flex flex-wrap gap-2">
                    <button
                        onClick={() => onView(reservation)}
                        className="inline-flex items-center gap-1.5 text-xs font-medium text-brand-primary border border-brand-gold/40 hover:bg-brand-gold/10 hover:border-brand-gold px-3 py-1.5 rounded-lg transition-all"
                    >
                        Ver detalle
                    </button>

                    {reservation.status === 'pending' && (
                        <>
                            <button
                                onClick={() => router.post(route('host.reservations.accept', reservation.id))}
                                className="bg-emerald-600 hover:bg-emerald-700 text-white text-[10px] font-bold px-3 py-1.5 rounded-lg transition-colors flex items-center gap-1"
                            >
                                <span className="material-symbols-outlined text-sm">check_circle</span>
                                ACEPTAR
                            </button>
                            <button
                                onClick={() => {
                                    const reason = prompt("Indique el motivo del rechazo:");
                                    if(reason) router.post(route('host.reservations.reject', reservation.id), { reason });
                                }}
                                className="bg-rose-600 hover:bg-rose-700 text-white text-[10px] font-bold px-3 py-1.5 rounded-lg transition-colors flex items-center gap-1"
                            >
                                <span className="material-symbols-outlined text-sm">cancel</span>
                                RECHAZAR
                            </button>
                        </>
                    )}

                    {reservation.status === 'confirmed' && (
                        <button
                            onClick={() => {
                                if(confirm("¿Confirmas que el cliente ha llegado? Se descontará la comisión de tu saldo.")) {
                                    router.post(route('host.reservations.arrived', reservation.id));
                                }
                            }}
                            className="bg-brand-primary hover:brightness-110 text-brand-gold text-[10px] font-bold px-3 py-1.5 rounded-lg transition-all flex items-center gap-1 shadow-lg shadow-brand-primary/20"
                        >
                            <span className="material-symbols-outlined text-sm">hail</span>
                            CLIENTE LLEGÓ
                        </button>
                    )}
                </div>
            </td>
        </tr>
    );
}

// ── Reservation detail modal ──────────────────────────────────────────────────
export function ReservationModal({ reservation, onClose, actions }) {
    if (!reservation) return null;
    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <div
                className="absolute inset-0 bg-brand-primary/60 backdrop-blur-sm"
                onClick={onClose}
            />
            <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-lg overflow-hidden">
                <div className="h-1 w-full bg-brand-gold" />
                <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100">
                    <div>
                        <h3 className="font-semibold text-brand-primary">
                            Detalle de reserva
                        </h3>
                        <p className="text-xs font-mono text-brand-gold mt-0.5">
                            {reservation.code}
                        </p>
                    </div>
                    <button
                        onClick={onClose}
                        className="p-1.5 rounded-lg hover:bg-gray-100 text-gray-400 transition-colors"
                    >
                        <X size={17} />
                    </button>
                </div>

                <div className="p-6 space-y-4 max-h-[75vh] overflow-y-auto">
                    {/* Huésped */}
                    <Section title="Huésped">
                        <div className="flex items-center gap-3">
                            <Avatar name={reservation.guest_name || reservation.guest.name} />
                            <div>
                                <p className="text-sm font-semibold text-brand-primary">
                                    {reservation.guest_name || reservation.guest.name}
                                    {reservation.guest_name && (
                                        <span className="ml-2 text-[10px] bg-slate-100 text-slate-400 px-1.5 py-0.5 rounded uppercase">Alias</span>
                                    )}
                                </p>
                                <p className="text-xs text-gray-400">
                                    {reservation.phone || "Sin celular registrado"}
                                </p>
                            </div>
                        </div>
                        {reservation.arrival_time && (
                            <div className="mt-3 pt-3 border-t border-gray-100">
                                <InfoRow 
                                    icon={<Clock size={12} className="text-brand-gold" />}
                                    label="Hora Est. Llegada"
                                    value={reservation.arrival_time}
                                />
                                {reservation.expires_at && (
                                    <p className="text-[10px] text-rose-500 font-bold mt-1">
                                        ⏱ Límite de espera: {new Date(reservation.expires_at).toLocaleTimeString('es-PE', { hour: '2-digit', minute: '2-digit' })}
                                    </p>
                                )}
                            </div>
                        )}
                    </Section>

                    {/* Propiedad */}
                    <Section title="Propiedad y habitación">
                        <InfoRow
                            icon={
                                <BedDouble
                                    size={13}
                                    className="text-brand-gold"
                                />
                            }
                            label="Propiedad"
                            value={reservation.property.name}
                        />
                        <InfoRow
                            icon={
                                <BedDouble
                                    size={13}
                                    className="text-brand-gold"
                                />
                            }
                            label="Tipo"
                            value={reservation.room_type.name}
                        />
                        {reservation.room && (
                            <InfoRow
                                icon={
                                    <Hash
                                        size={13}
                                        className="text-brand-gold"
                                    />
                                }
                                label="Habitación"
                                value={`Hab. ${reservation.room.room_number}`}
                            />
                        )}
                    </Section>

                    {/* Fechas */}
                    <Section title="Estadía">
                        <InfoRow
                            icon={
                                <Calendar
                                    size={13}
                                    className="text-brand-gold"
                                />
                            }
                            label="Check-in"
                            value={formatDate(reservation.check_in)}
                        />
                        <InfoRow
                            icon={
                                <Calendar
                                    size={13}
                                    className="text-brand-gold"
                                />
                            }
                            label="Check-out"
                            value={formatDate(reservation.check_out)}
                        />
                        <InfoRow
                            icon={
                                <Calendar
                                    size={13}
                                    className="text-brand-gold"
                                />
                            }
                            label="Noches"
                            value={reservation.nights}
                        />
                        <InfoRow
                            icon={
                                <User size={13} className="text-brand-gold" />
                            }
                            label="Huéspedes"
                            value={`${reservation.adults} adulto${reservation.adults > 1 ? "s" : ""}${reservation.children > 0 ? `, ${reservation.children} niño${reservation.children > 1 ? "s" : ""}` : ""}`}
                        />
                    </Section>

                    {/* Precios */}
                    <Section title="Precios">
                        <InfoRow
                            icon={
                                <Banknote
                                    size={13}
                                    className="text-brand-gold"
                                />
                            }
                            label="Por noche"
                            value={`S/ ${parseFloat(reservation.price_per_night).toFixed(2)}`}
                        />
                        <InfoRow
                            icon={
                                <Banknote
                                    size={13}
                                    className="text-brand-gold"
                                />
                            }
                            label="Subtotal"
                            value={`S/ ${parseFloat(reservation.subtotal).toFixed(2)}`}
                        />
                        <InfoRow
                            icon={
                                <Banknote
                                    size={13}
                                    className="text-brand-gold"
                                />
                            }
                            label="Comisión"
                            value={`S/ ${parseFloat(reservation.platform_fee).toFixed(2)}`}
                        />
                        <div className="flex items-center justify-between pt-2 border-t border-gray-100 mt-1">
                            <span className="text-sm font-semibold text-brand-primary">
                                Total
                            </span>
                            <span className="text-sm font-bold text-brand-gold">
                                S/ {parseFloat(reservation.total).toFixed(2)}
                            </span>
                        </div>
                    </Section>

                    {/* Solicitudes especiales */}
                    {reservation.special_requests && (
                        <Section title="Solicitudes especiales">
                            <p className="text-sm text-gray-600 italic">
                                "{reservation.special_requests}"
                            </p>
                        </Section>
                    )}

                    {/* Cancelación */}
                    {reservation.cancellation_reason && (
                        <Section title="Motivo de cancelación">
                            <p className="text-sm text-red-500">
                                {reservation.cancellation_reason}
                            </p>
                        </Section>
                    )}

                    {/* Estado */}
                    <div className="flex items-center justify-between">
                        <span className="text-xs text-gray-400">
                            Estado actual
                        </span>
                        <StatusBadge status={reservation.status} />
                    </div>

                    {/* Acciones extra (botones opcionales por página) */}
                    {actions && (
                        <div className="flex gap-2 pt-2 border-t border-gray-100">
                            {actions(reservation)}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}

function Section({ title, children }) {
    return (
        <div className="space-y-2">
            <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider">
                {title}
            </p>
            <div className="bg-gray-50 rounded-xl px-4 py-3 space-y-2">
                {children}
            </div>
        </div>
    );
}

function InfoRow({ icon, label, value }) {
    return (
        <div className="flex items-center justify-between">
            <div className="flex items-center gap-1.5 text-xs text-gray-400">
                {icon} {label}
            </div>
            <span className="text-xs font-medium text-brand-primary">
                {value}
            </span>
        </div>
    );
}

// ── Shared page layout (tabla + filtros + paginación) ─────────────────────────
export function ReservationsPage({
    title,
    subtitle,
    reservations,
    filters,
    routeName,
    columns = [],
    extraCol,
    actions,
}) {
    const [selectedReservation, setSelectedReservation] = useState(null);
    const [search, setSearch] = useState(filters?.search || "");

    const applySearch = () => {
        const params = {};
        if (search) params.search = search;
        router.get(route(routeName), params, {
            preserveState: true,
            replace: true,
        });
    };

    const heads = [
        "Código",
        "Huésped",
        "Propiedad / Tipo",
        "Fechas",
        "Total",
        "Estado",
        ...columns,
        "",
    ];

    return (
        <div className="min-h-screen p-6 rounded-lg">
            <div className="max-w-7xl mx-auto space-y-6">
                {/* Header */}
                <div>
                    <h1 className="text-2xl font-bold text-brand-primary tracking-tight">
                        {title}
                    </h1>
                    <p className="text-sm text-gray-400 mt-0.5">{subtitle}</p>
                </div>

                {/* Buscador */}
                <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-4 flex gap-3 items-center">
                    <SlidersHorizontal
                        size={15}
                        className="text-brand-gold shrink-0"
                    />
                    <div className="relative flex-1">
                        <Search
                            size={14}
                            className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-300"
                        />
                        <input
                            type="text"
                            placeholder="Buscar por código, huésped o propiedad..."
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            onKeyDown={(e) =>
                                e.key === "Enter" && applySearch()
                            }
                            className="w-full pl-9 pr-3 py-2 text-sm border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-gold/30 focus:border-brand-gold transition placeholder-gray-300"
                        />
                    </div>
                    <button
                        onClick={applySearch}
                        className="px-4 py-2 text-sm font-medium bg-brand-primary text-white rounded-xl hover:bg-brand-secondary transition"
                    >
                        Buscar
                    </button>
                    {search && (
                        <button
                            onClick={() => {
                                setSearch("");
                                router.get(
                                    route(routeName),
                                    {},
                                    { preserveState: true, replace: true },
                                );
                            }}
                            className="text-xs text-gray-400 hover:text-brand-primary flex items-center gap-1 transition"
                        >
                            <X size={12} /> Limpiar
                        </button>
                    )}
                </div>

                {/* Tabla */}
                <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
                    <div className="overflow-x-auto">
                        <table className="w-full">
                            <thead>
                                <tr className="border-b border-gray-100 bg-brand-primary/[0.02]">
                                    {heads.map((h) => (
                                        <th
                                            key={h}
                                            className="px-5 py-3 text-left text-xs font-semibold text-gray-400 uppercase tracking-wider"
                                        >
                                            {h}
                                        </th>
                                    ))}
                                </tr>
                            </thead>
                            <tbody>
                                {reservations?.data?.length > 0 ? (
                                    reservations.data.map((r) => (
                                        <ReservationRow
                                            key={r.id}
                                            reservation={r}
                                            onView={setSelectedReservation}
                                            extraCol={extraCol}
                                        />
                                    ))
                                ) : (
                                    <tr>
                                        <td
                                            colSpan={heads.length}
                                            className="py-20 text-center"
                                        >
                                            <div className="w-12 h-12 rounded-full bg-brand-gold/10 flex items-center justify-center mx-auto mb-3">
                                                <Calendar
                                                    size={22}
                                                    className="text-brand-gold"
                                                />
                                            </div>
                                            <p className="text-sm text-gray-400">
                                                No hay reservas en esta sección
                                            </p>
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>

                    {/* Paginación */}
                    {reservations?.last_page > 1 && (
                        <div className="flex items-center justify-between px-5 py-3 border-t border-gray-100">
                            <p className="text-xs text-gray-400">
                                Mostrando {reservations.from}–{reservations.to}{" "}
                                de {reservations.total} reservas
                            </p>
                            <div className="flex items-center gap-1">
                                <button
                                    onClick={() =>
                                        router.get(
                                            reservations.prev_page_url,
                                            {},
                                            { preserveState: true },
                                        )
                                    }
                                    disabled={!reservations.prev_page_url}
                                    className="p-1.5 rounded-lg hover:bg-gray-100 disabled:opacity-30 disabled:cursor-not-allowed transition"
                                >
                                    <ChevronLeft
                                        size={15}
                                        className="text-brand-primary"
                                    />
                                </button>
                                {Array.from(
                                    { length: reservations.last_page },
                                    (_, i) => i + 1,
                                ).map((p) => (
                                    <button
                                        key={p}
                                        onClick={() =>
                                            router.get(
                                                route(routeName),
                                                { ...filters, page: p },
                                                { preserveState: true },
                                            )
                                        }
                                        className={`w-7 h-7 text-xs rounded-lg font-medium transition ${p === reservations.current_page ? "bg-brand-primary text-brand-gold" : "hover:bg-gray-100 text-gray-500"}`}
                                    >
                                        {p}
                                    </button>
                                ))}
                                <button
                                    onClick={() =>
                                        router.get(
                                            reservations.next_page_url,
                                            {},
                                            { preserveState: true },
                                        )
                                    }
                                    disabled={!reservations.next_page_url}
                                    className="p-1.5 rounded-lg hover:bg-gray-100 disabled:opacity-30 disabled:cursor-not-allowed transition"
                                >
                                    <ChevronRight
                                        size={15}
                                        className="text-brand-primary"
                                    />
                                </button>
                            </div>
                        </div>
                    )}
                </div>
            </div>

            {selectedReservation && (
                <ReservationModal
                    reservation={selectedReservation}
                    onClose={() => setSelectedReservation(null)}
                    actions={actions}
                />
            )}
        </div>
    );
}
