import { useState } from "react";
import { router, useForm } from "@inertiajs/react";
import DashboardLayout from "@/Pages/DashboardLayout";
import {
    CheckCircle,
    XCircle,
    Clock,
    Eye,
    AlertCircle,
    RefreshCw,
    TrendingUp,
    Filter,
} from "lucide-react";

// ─── Badge estado ─────────────────────────────────────────────────────────────
function StatusBadge({ status }) {
    const config = {
        pending: {
            label: "Pendiente",
            icon: Clock,
            cls: "bg-brand-orange/10 text-brand-orange border-brand-orange/20",
        },
        approved: {
            label: "Aprobado",
            icon: CheckCircle,
            cls: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
        },
        rejected: {
            label: "Rechazado",
            icon: XCircle,
            cls: "bg-red-500/10 text-red-400 border-red-500/20",
        },
    }[status] ?? {
        label: status,
        icon: AlertCircle,
        cls: "bg-brand-muted/10 text-white/40 border-brand-muted/20",
    };

    const Icon = config.icon;

    return (
        <span
            className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-semibold border ${config.cls}`}
        >
            <Icon className="w-3 h-3" />
            {config.label}
        </span>
    );
}

// ─── Modal rechazar ───────────────────────────────────────────────────────────
function RejectModal({ request, onClose }) {
    const { data, setData, post, processing, errors } = useForm({
        admin_notes: "",
    });

    const submit = (e) => {
        e.preventDefault();
        post(route("admin.hosts.recharges.reject", request.id), {
            onSuccess: onClose,
        });
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-brand-navy/60 backdrop-blur-sm">
            <div className="w-full max-w-md bg-brand-secondary rounded-2xl border border-brand-muted overflow-hidden shadow-2xl">
                <div className="px-6 py-5 border-b border-white/8 bg-red-500/5">
                    <div className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded-xl bg-red-500/15 border border-red-500/25 flex items-center justify-center shrink-0">
                            <XCircle className="w-5 h-5 text-red-400" />
                        </div>
                        <div>
                            <h3 className="font-bold text-white text-base leading-tight">
                                Rechazar solicitud
                            </h3>
                            <p className="text-xs text-white/40 mt-0.5">
                                S/ {Number(request.amount).toFixed(2)} —{" "}
                                {request.host.name}
                            </p>
                        </div>
                    </div>
                </div>
                <form onSubmit={submit} className="px-6 py-5 space-y-4">
                    <div>
                        <label className="block text-xs font-semibold text-white/50 uppercase tracking-widest mb-2">
                            Motivo del rechazo
                        </label>
                        <textarea
                            rows={3}
                            placeholder="Ej: El comprobante no es legible..."
                            value={data.admin_notes}
                            onChange={(e) =>
                                setData("admin_notes", e.target.value)
                            }
                            className="w-full px-3.5 py-3 bg-white/5 border border-white/10 rounded-xl
                                text-white placeholder-white/20 text-sm focus:outline-none resize-none
                                focus:ring-1 focus:ring-red-400/40 focus:border-red-400/30 transition-all"
                        />
                        {errors.admin_notes && (
                            <p className="mt-1.5 text-xs text-red-400 flex items-center gap-1">
                                <AlertCircle className="w-3 h-3" />{" "}
                                {errors.admin_notes}
                            </p>
                        )}
                    </div>
                    <div className="flex gap-3 pt-1">
                        <button
                            type="button"
                            onClick={onClose}
                            className="flex-1 py-2.5 rounded-xl border border-white/10 text-white/50
                                hover:text-white hover:border-white/20 text-sm font-medium transition-colors"
                        >
                            Cancelar
                        </button>
                        <button
                            type="submit"
                            disabled={processing}
                            className="flex-1 py-2.5 rounded-xl bg-red-500 text-white font-semibold
                                text-sm hover:bg-red-400 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            {processing ? "Rechazando..." : "Confirmar rechazo"}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}

// ─── Stat Card ────────────────────────────────────────────────────────────────
function StatCard({ label, count, icon: Icon, color, bg, border }) {
    return (
        <div
            className={`relative overflow-hidden bg-brand-secondary rounded-2xl border ${border} p-4 md:p-5 shadow-sm`}
        >
            <div
                className={`absolute -top-6 -right-6 w-20 h-20 rounded-full ${bg} blur-2xl opacity-40`}
            />
            <div
                className={`relative w-9 h-9 md:w-10 md:h-10 rounded-xl ${bg} border ${border} flex items-center justify-center mb-3 md:mb-4`}
            >
                <Icon className={`w-4 h-4 md:w-5 md:h-5 ${color}`} />
            </div>
            <p
                className={`text-2xl md:text-3xl font-bold ${color} tabular-nums`}
            >
                {count}
            </p>
            <p className="text-xs text-white/35 mt-1 font-medium">{label}</p>
        </div>
    );
}

// ─── Card mobile ──────────────────────────────────────────────────────────────
function RequestCard({ r, onApprove, onReject }) {
    return (
        <div className="bg-brand-secondary rounded-xl border border-brand-muted p-4 space-y-3 shadow-md">
            <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-3 min-w-0">
                    <div
                        className="w-9 h-9 rounded-full bg-brand-gold/10 border border-brand-gold/20
                        flex items-center justify-center text-brand-gold text-xs font-bold shrink-0"
                    >
                        {r.host.name.charAt(0).toUpperCase()}
                    </div>
                    <div className="min-w-0">
                        <p className="text-sm font-semibold text-white truncate">
                            {r.host.name}
                        </p>
                        <p className="text-xs text-white/35 truncate">
                            {r.host.email}
                        </p>
                    </div>
                </div>
                <StatusBadge status={r.status} />
            </div>

            <div className="flex items-center justify-between pt-2 border-t border-white/5">
                <p className="text-lg font-bold text-brand-gold">
                    S/ {Number(r.amount).toFixed(2)}
                </p>
                <p className="text-xs text-white/35">{r.created_at}</p>
            </div>

            {r.status === "rejected" && r.admin_notes && (
                <p className="text-xs text-red-400/60 italic">
                    "{r.admin_notes}"
                </p>
            )}

            <div className="flex items-center gap-2 pt-1 flex-wrap">
                <a
                    href={route("admin.hosts.recharges.voucher", r.id)}
                    target="_blank"
                    className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-white/40
                        hover:text-white hover:bg-white/8 text-xs font-medium transition-colors border border-white/8"
                >
                    <Eye className="w-3.5 h-3.5" /> Comprobante
                </a>
                {r.status === "pending" && (
                    <>
                        <button
                            onClick={() => onApprove(r.id)}
                            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-emerald-400
                                hover:bg-emerald-400/10 text-xs font-medium transition-colors border border-emerald-400/20"
                        >
                            <CheckCircle className="w-3.5 h-3.5" /> Aprobar
                        </button>
                        <button
                            onClick={() => onReject(r)}
                            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-red-400
                                hover:bg-red-400/10 text-xs font-medium transition-colors border border-red-400/20"
                        >
                            <XCircle className="w-3.5 h-3.5" /> Rechazar
                        </button>
                    </>
                )}
            </div>
        </div>
    );
}

// ─── Página principal ─────────────────────────────────────────────────────────
export default function AdminRecharges({
    requests = [],
    counts,
    currentStatus,
}) {
    const [rejectTarget, setRejectTarget] = useState(null);

    const tabs = [
        {
            key: "pending",
            label: "Pendientes",
            count: counts.pending,
            activeColor: "text-yellow-300",
            activeBg: "bg-yellow-400/10 border-yellow-400/20",
        },
        {
            key: "approved",
            label: "Aprobadas",
            count: counts.approved,
            activeColor: "text-emerald-300",
            activeBg: "bg-emerald-400/10 border-emerald-400/20",
        },
        {
            key: "rejected",
            label: "Rechazadas",
            count: counts.rejected,
            activeColor: "text-red-300",
            activeBg: "bg-red-400/10 border-red-400/20",
        },
        {
            key: "all",
            label: "Todas",
            count: counts.pending + counts.approved + counts.rejected,
            activeColor: "text-white",
            activeBg: "bg-brand-navy border-brand-muted",
        },
    ];

    const handleApprove = (id) => {
        if (!confirm("¿Confirmas la aprobación de esta recarga?")) return;
        router.post(
            route("admin.hosts.recharges.approve", id),
            {},
            {
                onError: (e) => console.error(e),
            },
        );
    };

    const goToTab = (key) => {
        router.get(
            route("admin.hosts.recharges"),
            { status: key },
            { preserveState: true },
        );
    };

    const totalAmount = requests.reduce((sum, r) => sum + Number(r.amount), 0);

    return (
        <>
            {rejectTarget && (
                <RejectModal
                    request={rejectTarget}
                    onClose={() => setRejectTarget(null)}
                />
            )}

            {/* Wrapper centrado */}
            <div className="w-full max-w-6xl mx-auto px-4 sm:px-6 space-y-6">
                {/* Header */}
                <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3">
                    <div>
                        <h1 className="text-xl md:text-2xl font-bold text-white tracking-tight">
                            Recargas de saldo
                        </h1>
                        <p className="text-sm text-white/40 mt-1">
                            Gestiona y procesa las solicitudes de los
                            anfitriones
                        </p>
                    </div>
                    {requests.length > 0 && (
                        <div className="flex items-center gap-2 px-4 py-2 bg-brand-secondary border border-brand-gold/20 rounded-xl self-start shrink-0">
                            <TrendingUp className="w-4 h-4 text-brand-gold" />
                            <span className="text-sm font-semibold text-brand-gold">
                                S/ {totalAmount.toFixed(2)}
                            </span>
                            <span className="text-xs text-white/30">
                                en vista
                            </span>
                        </div>
                    )}
                </div>

                {/* Stats */}
                <div className="grid grid-cols-3 gap-3 md:gap-4">
                    <StatCard
                        label="Pendientes"
                        count={counts.pending}
                        icon={Clock}
                        color="text-yellow-400"
                        bg="bg-yellow-400/10"
                        border="border-yellow-400/20"
                    />
                    <StatCard
                        label="Aprobadas"
                        count={counts.approved}
                        icon={CheckCircle}
                        color="text-emerald-400"
                        bg="bg-emerald-400/10"
                        border="border-emerald-400/20"
                    />
                    <StatCard
                        label="Rechazadas"
                        count={counts.rejected}
                        icon={XCircle}
                        color="text-red-400"
                        bg="bg-red-400/10"
                        border="border-red-400/20"
                    />
                </div>

                {/* Tabs — scroll horizontal en mobile */}
                <div className="flex items-center gap-2 bg-brand-secondary p-3 rounded-lg">
                    <Filter className="w-4 h-4 text-white/20 shrink-0 hidden sm:block" />
                    <div className="overflow-x-auto scrollbar-none w-full sm:w-auto">
                        <div className="flex gap-1 bg-white/4 rounded-xl p-1 w-max sm:w-auto">
                            {tabs.map((tab) => {
                                const isActive = currentStatus === tab.key;
                                return (
                                    <button
                                        key={tab.key}
                                        onClick={() => goToTab(tab.key)}
                                        className={`flex items-center gap-2 px-3 sm:px-4 py-2 rounded-lg text-sm font-medium transition-all border whitespace-nowrap
                                            ${
                                                isActive
                                                    ? `${tab.activeBg} ${tab.activeColor} shadow-sm`
                                                    : "border-transparent text-white/40 hover:text-white/70 hover:bg-white/4"
                                            }`}
                                    >
                                        {tab.label}
                                        {tab.count > 0 && (
                                            <span
                                                className={`text-xs font-bold tabular-nums px-1.5 py-0.5 rounded-md
                                                ${isActive ? "bg-white/10" : "bg-white/5 text-white/30"}`}
                                            >
                                                {tab.count}
                                            </span>
                                        )}
                                    </button>
                                );
                            })}
                        </div>
                    </div>
                </div>

                {/* Contenido */}
                {requests.length === 0 ? (
                    <div className="bg-brand-secondary rounded-2xl border border-white/8 px-6 py-16 text-center">
                        <div className="w-14 h-14 rounded-2xl bg-white/4 border border-white/8 flex items-center justify-center mx-auto mb-4">
                            <RefreshCw className="w-6 h-6 text-white/15" />
                        </div>
                        <p className="text-sm font-medium text-white/25">
                            No hay solicitudes en esta categoría
                        </p>
                        <p className="text-xs text-white/15 mt-1">
                            Las nuevas solicitudes aparecerán aquí
                        </p>
                    </div>
                ) : (
                    <>
                        {/* Mobile: cards */}
                        <div className="flex flex-col gap-3 md:hidden">
                            {requests.map((r) => (
                                <RequestCard
                                    key={r.id}
                                    r={r}
                                    onApprove={handleApprove}
                                    onReject={setRejectTarget}
                                />
                            ))}
                        </div>

                        {/* Desktop: tabla */}
                        <div className="hidden md:block bg-brand-secondary rounded-2xl border border-brand-muted overflow-hidden shadow-xl">
                            <div className="overflow-x-auto">
                                <div className="min-w-[700px]">
                                    <div className="grid grid-cols-12 gap-4 px-6 py-4 bg-brand-navy/30">
                                        <p className="col-span-4 text-[10px] font-bold uppercase tracking-[0.1em] text-white/20">
                                            Anfitrión
                                        </p>
                                        <p className="col-span-2 text-[10px] font-bold uppercase tracking-[0.1em] text-white/20">
                                            Monto
                                        </p>
                                        <p className="col-span-2 text-[10px] font-bold uppercase tracking-[0.1em] text-white/20">
                                            Fecha
                                        </p>
                                        <p className="col-span-2 text-[10px] font-bold uppercase tracking-[0.1em] text-white/20">
                                            Estado
                                        </p>
                                        <p className="col-span-2 text-[10px] font-bold uppercase tracking-[0.1em] text-white/20 text-right">
                                            Acciones
                                        </p>
                                    </div>

                                    <div className="divide-y divide-white/5">
                                        {requests.map((r) => (
                                            <div
                                                key={r.id}
                                                className="grid grid-cols-12 gap-4 px-6 py-4 items-center hover:bg-white/3 transition-colors group"
                                            >
                                                <div className="col-span-4 flex items-center gap-3">
                                                    <div
                                                        className="w-9 h-9 rounded-full bg-brand-gold/10 border border-brand-gold/20
                                                        flex items-center justify-center text-brand-gold text-xs font-bold shrink-0
                                                        group-hover:bg-brand-gold/15 transition-colors"
                                                    >
                                                        {r.host.name
                                                            .charAt(0)
                                                            .toUpperCase()}
                                                    </div>
                                                    <div className="min-w-0">
                                                        <p className="text-sm font-semibold text-white truncate">
                                                            {r.host.name}
                                                        </p>
                                                        <p className="text-xs text-white/35 truncate">
                                                            {r.host.email}
                                                        </p>
                                                    </div>
                                                </div>

                                                <div className="col-span-2">
                                                    <p className="text-sm font-bold text-brand-gold">
                                                        S/{" "}
                                                        {Number(
                                                            r.amount,
                                                        ).toFixed(2)}
                                                    </p>
                                                </div>

                                                <div className="col-span-2">
                                                    <p className="text-xs text-white/40 font-medium">
                                                        {r.created_at}
                                                    </p>
                                                    {r.reviewed_at && (
                                                        <p className="text-[10px] text-white/20 mt-0.5">
                                                            Rev: {r.reviewed_at}
                                                        </p>
                                                    )}
                                                </div>

                                                <div className="col-span-2">
                                                    <StatusBadge
                                                        status={r.status}
                                                    />
                                                    {r.status === "rejected" &&
                                                        r.admin_notes && (
                                                            <p
                                                                className="text-[11px] text-red-400/50 mt-1.5 truncate max-w-[130px] italic"
                                                                title={
                                                                    r.admin_notes
                                                                }
                                                            >
                                                                "{r.admin_notes}
                                                                "
                                                            </p>
                                                        )}
                                                </div>

                                                <div className="col-span-2 flex items-center justify-end gap-1.5">
                                                    <a
                                                        href={route(
                                                            "admin.hosts.recharges.voucher",
                                                            r.id,
                                                        )}
                                                        target="_blank"
                                                        className="p-2 rounded-lg text-white/25 hover:text-white/80 hover:bg-white/8 transition-colors"
                                                        title="Ver comprobante"
                                                    >
                                                        <Eye className="w-4 h-4" />
                                                    </a>
                                                    {r.status === "pending" && (
                                                        <>
                                                            <button
                                                                onClick={() =>
                                                                    handleApprove(
                                                                        r.id,
                                                                    )
                                                                }
                                                                className="p-2 rounded-lg text-emerald-400/40 hover:text-emerald-400 hover:bg-emerald-400/10 transition-colors"
                                                                title="Aprobar"
                                                            >
                                                                <CheckCircle className="w-4 h-4" />
                                                            </button>
                                                            <button
                                                                onClick={() =>
                                                                    setRejectTarget(
                                                                        r,
                                                                    )
                                                                }
                                                                className="p-2 rounded-lg text-red-400/40 hover:text-red-400 hover:bg-red-400/10 transition-colors"
                                                                title="Rechazar"
                                                            >
                                                                <XCircle className="w-4 h-4" />
                                                            </button>
                                                        </>
                                                    )}
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </>
                )}
            </div>
        </>
    );
}

AdminRecharges.layout = (page) => <DashboardLayout>{page}</DashboardLayout>;
