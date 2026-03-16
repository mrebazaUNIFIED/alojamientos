import { useState } from "react";
import { useForm, router } from "@inertiajs/react";
import DashboardLayout from "@/Pages/DashboardLayout";
import {
    Wallet,
    Plus,
    Upload,
    Clock,
    CheckCircle,
    XCircle,
    AlertCircle,
    ChevronDown,
    FileText,
    RefreshCw,
} from "lucide-react";

// ─── Badge de estado ──────────────────────────────────────────────────────────
function StatusBadge({ status }) {
    const config = {
        pending: {
            label: "Pendiente",
            icon: Clock,
            cls: "bg-[#F16E22]/10 text-[#F16E22] border-[#F16E22]/20",
        },
        approved: {
            label: "Aprobado",
            icon: CheckCircle,
            cls: "bg-emerald-400/10 text-emerald-400 border-emerald-400/20",
        },
        rejected: {
            label: "Rechazado",
            icon: XCircle,
            cls: "bg-red-400/10 text-red-400 border-red-400/20",
        },
    }[status] ?? {
        label: status,
        icon: AlertCircle,
        cls: "bg-white/10 text-white/50 border-white/10",
    };

    return (
        <span
            className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-[11px] font-bold border uppercase tracking-wider ${config.cls}`}
        >
            <config.icon className="w-3 h-3" />
            {config.label}
        </span>
    );
}

// ─── Modal solicitar recarga ──────────────────────────────────────────────────
function RechargeModal({ onClose }) {
    const { data, setData, post, processing, errors, reset } = useForm({
        amount: "",
        voucher: null,
    });

    const [preview, setPreview] = useState(null);

    const handleFile = (e) => {
        const file = e.target.files[0];
        if (!file) return;
        setData("voucher", file);
        if (file.type.startsWith("image/")) {
            setPreview(URL.createObjectURL(file));
        } else {
            setPreview("pdf");
        }
    };

    const submit = (e) => {
        e.preventDefault();
        post(route("host.balance.store"), {
            forceFormData: true,
            onSuccess: () => {
                reset();
                onClose();
            },
        });
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#1B365D]/40 backdrop-blur-md">
            <div className="w-full max-w-md bg-[#1B365D] rounded-2xl border border-white/10 overflow-hidden shadow-2xl animate-in fade-in zoom-in duration-200">
                <div className="px-6 py-5 border-b border-white/5 bg-white/5 flex items-center justify-between">
                    <div>
                        <h3 className="font-bold text-white text-lg">
                            Solicitar recarga
                        </h3>
                        <p className="text-xs text-[#89CFF0] mt-0.5 opacity-80">
                            Escanea el QR y sube tu comprobante
                        </p>
                    </div>
                    <button
                        onClick={onClose}
                        className="p-2 rounded-lg text-white/30 hover:text-white hover:bg-white/10 transition-colors"
                    >
                        <XCircle className="w-5 h-5" />
                    </button>
                </div>

                <form onSubmit={submit} className="px-6 py-6 space-y-5">
                    {/* Yape QR Section */}
                    <div className="bg-white/5 rounded-2xl p-4 border border-white/10 text-center">
                        <p className="text-[10px] font-black text-[#89CFF0] uppercase tracking-[0.2em] mb-3">
                            Paga con Yape
                        </p>
                        <div className="relative mx-auto w-48 h-48 bg-white rounded-xl p-2 mb-3 shadow-lg group">
                            <img
                                src="/assets/yape/yape.png"
                                alt="Yape QR"
                                className="w-full h-full object-contain w-48 h-48"
                            />
                        </div>
                        <p className="text-xs text-white/70 leading-relaxed max-w-[240px] mx-auto">
                            Yapea el monto que necesites de saldo y adjunta la captura aquí abajo.
                        </p>
                    </div>

                    <div>
                        <label className="block text-[10px] font-black text-[#89CFF0] uppercase tracking-[0.2em] mb-2">
                            Monto yapeado (S/)
                        </label>
                        <div className="relative group">
                            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-[#F16E22] text-sm font-bold">
                                S/
                            </span>
                            <input
                                type="number"
                                min="10"
                                step="0.5"
                                placeholder="0.00"
                                value={data.amount}
                                onChange={(e) =>
                                    setData("amount", e.target.value)
                                }
                                className="w-full pl-10 pr-4 py-3.5 bg-white/5 border border-white/10 rounded-xl
                                    text-white placeholder-white/20 text-sm focus:outline-none
                                    focus:ring-2 focus:ring-[#F16E22]/40 focus:border-[#F16E22]/50 transition-all font-semibold"
                            />
                        </div>
                        {errors.amount && (
                            <p className="mt-2 text-[11px] text-red-400 flex items-center gap-1 font-medium">
                                <AlertCircle className="w-3 h-3" />{" "}
                                {errors.amount}
                            </p>
                        )}
                    </div>

                    <div>
                        <label className="block text-[10px] font-black text-[#89CFF0] uppercase tracking-[0.2em] mb-2">
                            Comprobante de pago
                        </label>
                        <label
                            className={`flex flex-col items-center justify-center w-full h-36 rounded-xl border-2 border-dashed cursor-pointer transition-all
                            ${preview ? "border-[#F16E22]/40 bg-[#F16E22]/5" : "border-white/10 bg-white/5 hover:border-[#4A90E2]/40 hover:bg-[#4A90E2]/5"}`}
                        >
                            {preview ? (
                                preview === "pdf" ? (
                                    <div className="flex flex-col items-center gap-2">
                                        <FileText className="w-10 h-10 text-[#F16E22]" />
                                        <span className="text-[11px] text-white/60 font-medium truncate max-w-[200px]">
                                            {data.voucher?.name}
                                        </span>
                                    </div>
                                ) : (
                                    <img
                                        src={preview}
                                        alt="preview"
                                        className="h-full w-full object-contain p-2 rounded-xl"
                                    />
                                )
                            ) : (
                                <div className="flex flex-col items-center gap-2 text-white/30 group">
                                    <Upload className="w-8 h-8 group-hover:text-[#89CFF0] transition-colors" />
                                    <span className="text-[11px] font-medium tracking-tight">
                                        Adjuntar JPG, PNG o PDF
                                    </span>
                                    <span className="text-[10px] opacity-50">
                                        máximo 5MB
                                    </span>
                                </div>
                            )}
                            <input
                                type="file"
                                className="hidden"
                                onChange={handleFile}
                                accept=".jpg,.jpeg,.png,.pdf"
                            />
                        </label>
                        {errors.voucher && (
                            <p className="mt-2 text-[11px] text-red-400 flex items-center gap-1 font-medium">
                                <AlertCircle className="w-3 h-3" />{" "}
                                {errors.voucher}
                            </p>
                        )}
                    </div>

                    <div className="flex gap-3 pt-2">
                        <button
                            type="button"
                            onClick={onClose}
                            className="flex-1 py-3 rounded-xl border border-white/10 text-white/60 hover:text-white hover:bg-white/5 text-sm font-bold transition-all"
                        >
                            Cancelar
                        </button>
                        <button
                            type="submit"
                            disabled={processing}
                            className="flex-1 py-3 rounded-xl bg-[#F16E22] text-white font-bold text-sm hover:bg-[#f38646] shadow-lg shadow-[#F16E22]/20 transition-all disabled:opacity-50"
                        >
                            {processing ? "Procesando..." : "Enviar solicitud"}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}

// ─── Página principal (Actualizada) ───────────────────────────────────────────
export default function BalanceIndex({ balance, requests }) {
    const [showModal, setShowModal] = useState(false);
    const hasPending = requests.some((r) => r.status === "pending");

    return (
        <>
            {showModal && <RechargeModal onClose={() => setShowModal(false)} />}

            <div className="max-w-5xl mx-auto space-y-8 animate-in fade-in duration-500">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div>
                        <h1 className="text-2xl font-black text-brand-heading tracking-tight uppercase">
                            Mi Saldo
                        </h1>
                        <p className="text-sm text-brand-body opacity-70">
                            Gestiona tus fondos y el historial de transacciones
                        </p>
                    </div>
                    <button
                        onClick={() => setShowModal(true)}
                        disabled={hasPending}
                        className="flex items-center justify-center gap-2 px-6 py-3 bg-[#F16E22] text-white font-bold text-sm rounded-xl hover:bg-[#f38646] shadow-lg shadow-[#F16E22]/20 transition-all disabled:opacity-40 disabled:grayscale"
                    >
                        <Plus className="w-5 h-5" /> Solicitar recarga
                    </button>
                </div>

                {/* Card de Saldo Principal */}
                <div className="bg-gradient-to-br from-[#1B365D] to-[#122540] rounded-3xl border border-white/10 p-8 shadow-xl relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-64 h-64 bg-[#4A90E2]/5 rounded-full -mr-32 -mt-32 blur-3xl" />

                    <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
                        <div className="flex items-center gap-5">
                            <div className="w-16 h-16 rounded-2xl bg-[#F16E22]/10 border border-[#F16E22]/20 flex items-center justify-center">
                                <Wallet className="w-8 h-8 text-[#F16E22]" />
                            </div>
                            <div>
                                <p className="text-xs font-black text-[#89CFF0] uppercase tracking-[0.2em] opacity-80">
                                    Saldo disponible
                                </p>
                                <div className="flex items-baseline gap-2 mt-1">
                                    <span className="text-xl font-bold text-white/50">
                                        S/
                                    </span>
                                    <span className="text-5xl font-black text-white tracking-tighter">
                                        {Number(balance).toLocaleString(
                                            "es-PE",
                                            { minimumFractionDigits: 2 },
                                        )}
                                    </span>
                                </div>
                            </div>
                        </div>

                        {hasPending && (
                            <div className="flex items-center gap-3 px-4 py-3 bg-[#F16E22]/10 border border-[#F16E22]/20 rounded-2xl animate-pulse">
                                <Clock className="w-5 h-5 text-[#F16E22] shrink-0" />
                                <p className="text-xs text-white/80 leading-snug">
                                    Tienes una solicitud{" "}
                                    <span className="font-bold text-[#F16E22]">
                                        pendiente
                                    </span>{" "}
                                    de validación.
                                </p>
                            </div>
                        )}
                    </div>
                </div>

                {/* Historial */}
                <div className="bg-[#1B365D] rounded-2xl border border-white/10 overflow-hidden shadow-sm">
                    <div className="px-6 py-4 border-b border-white/5 bg-white/5">
                        <h2 className="font-bold text-white text-sm uppercase tracking-widest">
                            Historial de recargas
                        </h2>
                    </div>

                    {requests.length === 0 ? (
                        <div className="px-6 py-20 text-center">
                            <RefreshCw className="w-12 h-12 text-white/5 mx-auto mb-4" />
                            <p className="text-white/30 font-medium">
                                No se encontraron movimientos registrados
                            </p>
                        </div>
                    ) : (
                        <div className="divide-y divide-white/5">
                            {requests.map((r) => (
                                <div
                                    key={r.id}
                                    className="px-6 py-5 flex items-center justify-between gap-4 hover:bg-white/[0.02] transition-colors group"
                                >
                                    <div className="flex items-center gap-4">
                                        <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center group-hover:scale-110 transition-transform">
                                            <FileText className="w-5 h-5 text-[#89CFF0]" />
                                        </div>
                                        <div>
                                            <p className="text-base font-bold text-white">
                                                S/ {Number(r.amount).toFixed(2)}
                                            </p>
                                            <p className="text-[11px] text-white/40 font-medium uppercase mt-0.5 tracking-tight">
                                                {r.created_at}
                                            </p>
                                        </div>
                                    </div>

                                    <div className="flex items-center gap-4">
                                        {r.status === "rejected" &&
                                            r.admin_notes && (
                                                <p className="text-[11px] text-red-400/80 max-w-[200px] text-right hidden lg:block italic leading-tight">
                                                    "{r.admin_notes}"
                                                </p>
                                            )}
                                        <StatusBadge status={r.status} />
                                        <a
                                            href={route(
                                                "host.balance.voucher",
                                                r.id,
                                            )}
                                            target="_blank"
                                            className="p-2.5 rounded-xl bg-white/5 text-white/40 hover:text-[#89CFF0] hover:bg-[#89CFF0]/10 transition-all shadow-sm"
                                            title="Ver comprobante"
                                        >
                                            <Upload className="w-4 h-4 rotate-180" />
                                        </a>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </>
    );
}


BalanceIndex.layout = (page) => <DashboardLayout   >{page}</DashboardLayout>;
