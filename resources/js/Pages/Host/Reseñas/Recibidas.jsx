import DashboardLayout from "@/Pages/DashboardLayout";
import React, { useState } from "react";
import { router } from "@inertiajs/react";
import {
    Star,
    Search,
    X,
    MessageSquare,
    ChevronLeft,
    ChevronRight,
    Building2,
    Calendar,
    Filter,
    ThumbsUp,
    AlertCircle,
    SlidersHorizontal,
} from "lucide-react";

// ── Helpers ───────────────────────────────────────────────────────────────────
const STAR_COLORS = {
    5: "text-emerald-500",
    4: "text-blue-400",
    3: "text-amber-400",
    2: "text-orange-400",
    1: "text-red-500",
};

const RATING_LABELS = {
    5: "Excelente",
    4: "Muy bueno",
    3: "Regular",
    2: "Malo",
    1: "Pésimo",
};

function Stars({ rating, size = 14 }) {
    return (
        <span className="flex items-center gap-0.5">
            {[1, 2, 3, 4, 5].map((s) => (
                <Star
                    key={s}
                    size={size}
                    className={
                        s <= rating ? STAR_COLORS[rating] : "text-gray-200"
                    }
                    fill={s <= rating ? "currentColor" : "none"}
                />
            ))}
        </span>
    );
}

function Avatar({ name }) {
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

// ── Sub-rating bar ────────────────────────────────────────────────────────────
function SubRatingBar({ label, value }) {
    if (!value) return null;
    return (
        <div className="flex items-center gap-2">
            <span className="text-xs text-gray-400 w-20 shrink-0">{label}</span>
            <div className="flex-1 h-1.5 bg-gray-100 rounded-full overflow-hidden">
                <div
                    className="h-full bg-brand-gold rounded-full transition-all"
                    style={{ width: `${(value / 5) * 100}%` }}
                />
            </div>
            <span className="text-xs font-semibold text-brand-primary w-6 text-right">
                {value}
            </span>
        </div>
    );
}

// ── Modal ─────────────────────────────────────────────────────────────────────
function ReviewModal({ review, onClose }) {
    const [reply, setReply] = useState(review.host_reply || "");
    const [editing, setEditing] = useState(!review.host_reply);
    const [processing, setProcessing] = useState(false);

    const handleReply = () => {
        setProcessing(true);
        router.post(
            route("host.reviews.reply", review.id),
            { reply },
            {
                preserveScroll: true,
                onSuccess: () => {
                    setEditing(false);
                    setProcessing(false);
                },
                onError: () => setProcessing(false),
            },
        );
    };

    const hasSubRatings =
        review.rating_cleanliness ||
        review.rating_location ||
        review.rating_service ||
        review.rating_value ||
        review.rating_amenities;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <div
                className="absolute inset-0 bg-brand-primary/60 backdrop-blur-sm"
                onClick={onClose}
            />

            <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-lg overflow-hidden">
                {/* Acento dorado top */}
                <div className="h-1 w-full bg-brand-gold" />
                <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100">
                    <h3 className="font-semibold text-brand-primary text-base">
                        Detalle de reseña
                    </h3>
                    <button
                        onClick={onClose}
                        className="p-1.5 rounded-lg hover:bg-gray-100 text-gray-400 transition-colors"
                    >
                        <X size={17} />
                    </button>
                </div>

                <div className="p-6 space-y-5 max-h-[80vh] overflow-y-auto">
                    {/* Guest + rating */}
                    <div className="flex items-start gap-3">
                        <Avatar name={review.guest.name} />
                        <div className="flex-1 min-w-0">
                            <p className="font-semibold text-brand-primary text-sm">
                                {review.guest.name}
                            </p>
                            <div className="flex items-center gap-2 mt-0.5">
                                <Stars rating={review.rating} size={13} />
                                <span
                                    className={`text-xs font-medium ${STAR_COLORS[review.rating]}`}
                                >
                                    {RATING_LABELS[review.rating]}
                                </span>
                            </div>
                        </div>
                        <span className="text-xs text-gray-400 shrink-0">
                            {new Date(review.created_at).toLocaleDateString(
                                "es-PE",
                                {
                                    day: "numeric",
                                    month: "short",
                                    year: "numeric",
                                },
                            )}
                        </span>
                    </div>

                    {/* Sub-ratings */}
                    {hasSubRatings && (
                        <div className="bg-gray-50 rounded-xl p-3 space-y-2">
                            <SubRatingBar
                                label="Limpieza"
                                value={review.rating_cleanliness}
                            />
                            <SubRatingBar
                                label="Ubicación"
                                value={review.rating_location}
                            />
                            <SubRatingBar
                                label="Servicio"
                                value={review.rating_service}
                            />
                            <SubRatingBar
                                label="Valor"
                                value={review.rating_value}
                            />
                            <SubRatingBar
                                label="Amenities"
                                value={review.rating_amenities}
                            />
                        </div>
                    )}

                    {/* Propiedad + fechas */}
                    <div className="flex items-center gap-2 text-xs text-gray-500 bg-brand-primary/5 rounded-lg px-3 py-2">
                        <Building2
                            size={13}
                            className="text-brand-gold shrink-0"
                        />
                        <span className="font-medium text-brand-primary">
                            {review.property.name}
                        </span>
                        <span className="text-gray-300">·</span>
                        <Calendar
                            size={13}
                            className="text-brand-gold shrink-0"
                        />
                        <span>
                            {new Date(
                                review.reservation.check_in,
                            ).toLocaleDateString("es-PE", {
                                day: "numeric",
                                month: "short",
                            })}
                            {" → "}
                            {new Date(
                                review.reservation.check_out,
                            ).toLocaleDateString("es-PE", {
                                day: "numeric",
                                month: "short",
                            })}
                        </span>
                    </div>

                    {/* Título */}
                    {review.title && (
                        <p className="text-sm font-semibold text-brand-primary">
                            "{review.title}"
                        </p>
                    )}

                    {/* Comentario */}
                    <div className="bg-gray-50 rounded-xl px-4 py-3">
                        <p className="text-sm text-gray-600 leading-relaxed italic">
                            "{review.body}"
                        </p>
                    </div>

                    {/* Respuesta del host */}
                    <div className="border-t border-gray-100 pt-4">
                        <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-3">
                            Tu respuesta pública
                        </p>

                        {editing ? (
                            <div className="space-y-2">
                                <textarea
                                    value={reply}
                                    onChange={(e) => setReply(e.target.value)}
                                    placeholder="Escribe una respuesta visible para el huésped y futuros visitantes..."
                                    rows={3}
                                    className="w-full text-sm border border-gray-200 rounded-xl px-3 py-2.5 text-gray-700 placeholder-gray-300 resize-none focus:outline-none focus:ring-2 focus:ring-brand-gold/30 focus:border-brand-gold transition"
                                />
                                <div className="flex gap-2 justify-end">
                                    {review.host_reply && (
                                        <button
                                            onClick={() => setEditing(false)}
                                            className="px-3 py-1.5 text-sm text-gray-400 hover:text-gray-600 transition"
                                        >
                                            Cancelar
                                        </button>
                                    )}
                                    <button
                                        onClick={handleReply}
                                        disabled={!reply.trim() || processing}
                                        className="px-4 py-1.5 text-sm bg-brand-primary text-white rounded-lg hover:bg-brand-secondary disabled:opacity-40 disabled:cursor-not-allowed transition font-medium"
                                    >
                                        {processing
                                            ? "Publicando..."
                                            : "Publicar respuesta"}
                                    </button>
                                </div>
                            </div>
                        ) : (
                            <div className="bg-brand-primary/5 border border-brand-gold/20 rounded-xl px-4 py-3">
                                <p className="text-sm text-gray-600 leading-relaxed">
                                    {reply}
                                </p>
                                <button
                                    onClick={() => setEditing(true)}
                                    className="text-xs text-brand-gold hover:text-brand-goldLight mt-2 font-medium transition"
                                >
                                    Editar respuesta
                                </button>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}

// ── Fila de tabla ─────────────────────────────────────────────────────────────
function ReviewRow({ review, onView }) {
    return (
        <tr className="hover:bg-brand-primary/[0.02] transition-colors border-b border-gray-50 last:border-0">
            <td className="px-5 py-3.5">
                <div className="flex items-center gap-3">
                    <Avatar name={review.guest.name} />
                    <div>
                        <p className="text-sm font-medium text-brand-primary">
                            {review.guest.name}
                        </p>
                        <p className="text-xs text-gray-400 mt-0.5">
                            {new Date(review.created_at).toLocaleDateString(
                                "es-PE",
                                {
                                    day: "numeric",
                                    month: "short",
                                    year: "numeric",
                                },
                            )}
                        </p>
                    </div>
                </div>
            </td>
            <td className="px-5 py-3.5">
                <div className="flex items-center gap-1.5">
                    <Building2 size={12} className="text-brand-gold shrink-0" />
                    <span className="text-sm text-gray-600 truncate max-w-[140px]">
                        {review.property.name}
                    </span>
                </div>
            </td>
            <td className="px-5 py-3.5">
                <div className="flex items-center gap-1.5">
                    <Stars rating={review.rating} size={12} />
                    <span
                        className={`text-xs font-bold ${STAR_COLORS[review.rating]}`}
                    >
                        {review.rating}.0
                    </span>
                </div>
            </td>
            <td className="px-5 py-3.5 max-w-[200px]">
                <p className="text-sm text-gray-400 truncate">{review.body}</p>
            </td>
            <td className="px-5 py-3.5">
                {review.host_reply ? (
                    <span className="inline-flex items-center gap-1 text-xs font-medium text-emerald-600 bg-emerald-50 px-2.5 py-1 rounded-full">
                        <ThumbsUp size={10} /> Respondida
                    </span>
                ) : (
                    <span className="inline-flex items-center gap-1 text-xs font-medium text-amber-600 bg-amber-50 px-2.5 py-1 rounded-full">
                        <AlertCircle size={10} /> Pendiente
                    </span>
                )}
            </td>
            <td className="px-5 py-3.5">
                <button
                    onClick={() => onView(review)}
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-brand-primary border border-brand-gold/40 hover:bg-brand-gold/10 hover:border-brand-gold px-3 py-1.5 rounded-lg transition-all"
                >
                    <MessageSquare size={12} className="text-brand-gold" />
                    Ver / Responder
                </button>
            </td>
        </tr>
    );
}

// ── Página principal ──────────────────────────────────────────────────────────
export default function Recibidas({ reviews, stats, filters }) {
    const [selectedReview, setSelectedReview] = useState(null);
    const [search, setSearch] = useState(filters?.search || "");
    const [filterRating, setFilterRating] = useState(filters?.rating || "all");
    const [filterReply, setFilterReply] = useState(filters?.reply || "all");

    const applyFilters = (overrides = {}) => {
        const params = {};
        const s = overrides.search ?? search;
        const r = overrides.rating ?? filterRating;
        const p = overrides.reply ?? filterReply;
        if (s) params.search = s;
        if (r && r !== "all") params.rating = r;
        if (p && p !== "all") params.reply = p;
        router.get(route("host.reviews.recibidas"), params, {
            preserveState: true,
            replace: true,
        });
    };

    const hasFilters =
        search || filterRating !== "all" || filterReply !== "all";

    return (
        <div className="min-h-screen  p-6">
            <div className="max-w-6xl mx-auto space-y-6">
                {/* Header */}
                <div className="flex items-start justify-between">
                    <div>
                        <h1 className="text-2xl font-bold text-brand-primary tracking-tight">
                            Reseñas recibidas
                        </h1>
                        <p className="text-sm text-gray-400 mt-0.5">
                            Gestiona y responde las opiniones de tus huéspedes
                        </p>
                    </div>
                    {stats?.pending > 0 && (
                        <div className="flex items-center gap-2 bg-amber-50 border border-amber-200 text-amber-700 text-xs font-medium px-3 py-2 rounded-xl">
                            <AlertCircle size={13} />
                            {stats.pending} reseña{stats.pending > 1 ? "s" : ""}{" "}
                            sin responder
                        </div>
                    )}
                </div>

                {/* Stats */}
                <div className="grid grid-cols-3 gap-4">
                    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm px-5 py-4">
                        <p className="text-xs font-medium text-gray-400 uppercase tracking-wider">
                            Total reseñas
                        </p>
                        <p className="text-3xl font-bold text-brand-primary mt-1.5">
                            {stats?.total ?? 0}
                        </p>
                    </div>
                    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm px-5 py-4">
                        <p className="text-xs font-medium text-gray-400 uppercase tracking-wider">
                            Calificación promedio
                        </p>
                        <div className="flex items-end gap-2 mt-1.5">
                            <p className="text-3xl font-bold text-brand-primary">
                                {stats?.avg_rating > 0 ? stats.avg_rating : "—"}
                            </p>
                            {stats?.avg_rating > 0 && (
                                <div className="mb-1">
                                    <Stars
                                        rating={Math.round(stats.avg_rating)}
                                        size={14}
                                    />
                                </div>
                            )}
                        </div>
                    </div>
                    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm px-5 py-4">
                        <p className="text-xs font-medium text-gray-400 uppercase tracking-wider">
                            Sin responder
                        </p>
                        <p
                            className={`text-3xl font-bold mt-1.5 ${stats?.pending > 0 ? "text-amber-500" : "text-emerald-500"}`}
                        >
                            {stats?.pending ?? 0}
                        </p>
                    </div>
                </div>

                {/* Filtros */}
                <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-4 flex flex-wrap gap-3 items-center">
                    <SlidersHorizontal
                        size={15}
                        className="text-brand-gold shrink-0"
                    />

                    <div className="relative flex-1 min-w-52">
                        <Search
                            size={14}
                            className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-300"
                        />
                        <input
                            type="text"
                            placeholder="Buscar por huésped, propiedad o comentario..."
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            onKeyDown={(e) =>
                                e.key === "Enter" && applyFilters({ search })
                            }
                            className="w-full pl-9 pr-3 py-2 text-sm border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-gold/30 focus:border-brand-gold transition placeholder-gray-300"
                        />
                    </div>

                    <select
                        value={filterRating}
                        onChange={(e) => {
                            setFilterRating(e.target.value);
                            applyFilters({ rating: e.target.value });
                        }}
                        className="px-3 py-2 text-sm border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-gold/30 focus:border-brand-gold appearance-none bg-white cursor-pointer text-gray-600 transition"
                    >
                        <option value="all">Todas las estrellas</option>
                        <option value="5">⭐ 5 — Excelente</option>
                        <option value="4">⭐ 4 — Muy bueno</option>
                        <option value="3">⭐ 3 — Regular</option>
                        <option value="2">⭐ 2 — Malo</option>
                        <option value="1">⭐ 1 — Pésimo</option>
                    </select>

                    <select
                        value={filterReply}
                        onChange={(e) => {
                            setFilterReply(e.target.value);
                            applyFilters({ reply: e.target.value });
                        }}
                        className="px-3 py-2 text-sm border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-gold/30 focus:border-brand-gold appearance-none bg-white cursor-pointer text-gray-600 transition"
                    >
                        <option value="all">Todas</option>
                        <option value="pending">Sin responder</option>
                        <option value="replied">Respondidas</option>
                    </select>

                    {hasFilters && (
                        <button
                            onClick={() => {
                                setSearch("");
                                setFilterRating("all");
                                setFilterReply("all");
                                router.get(
                                    route("host.reviews.recibidas"),
                                    {},
                                    { preserveState: true, replace: true },
                                );
                            }}
                            className="text-xs text-gray-400 hover:text-brand-primary flex items-center gap-1 transition"
                        >
                            <X size={12} /> Limpiar filtros
                        </button>
                    )}
                </div>

                {/* Tabla */}
                <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
                    <div className="overflow-x-auto">
                        <table className="w-full">
                            <thead>
                                <tr className="border-b border-gray-100 bg-brand-primary/[0.02]">
                                    {[
                                        "Huésped",
                                        "Propiedad",
                                        "Calificación",
                                        "Comentario",
                                        "Estado",
                                        "",
                                    ].map((h) => (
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
                                {reviews?.data?.length > 0 ? (
                                    reviews.data.map((review) => (
                                        <ReviewRow
                                            key={review.id}
                                            review={review}
                                            onView={setSelectedReview}
                                        />
                                    ))
                                ) : (
                                    <tr>
                                        <td
                                            colSpan={6}
                                            className="py-20 text-center"
                                        >
                                            <div className="w-12 h-12 rounded-full bg-brand-gold/10 flex items-center justify-center mx-auto mb-3">
                                                <Star
                                                    size={22}
                                                    className="text-brand-gold"
                                                />
                                            </div>
                                            <p className="text-sm text-gray-400">
                                                No hay reseñas que coincidan con
                                                los filtros
                                            </p>
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>

                    {/* Paginación */}
                    {reviews?.last_page > 1 && (
                        <div className="flex items-center justify-between px-5 py-3 border-t border-gray-100">
                            <p className="text-xs text-gray-400">
                                Mostrando {reviews.from}–{reviews.to} de{" "}
                                {reviews.total} reseñas
                            </p>
                            <div className="flex items-center gap-1">
                                <button
                                    onClick={() =>
                                        router.get(
                                            reviews.prev_page_url,
                                            {},
                                            { preserveState: true },
                                        )
                                    }
                                    disabled={!reviews.prev_page_url}
                                    className="p-1.5 rounded-lg hover:bg-gray-100 disabled:opacity-30 disabled:cursor-not-allowed transition"
                                >
                                    <ChevronLeft
                                        size={15}
                                        className="text-brand-primary"
                                    />
                                </button>
                                {Array.from(
                                    { length: reviews.last_page },
                                    (_, i) => i + 1,
                                ).map((p) => (
                                    <button
                                        key={p}
                                        onClick={() =>
                                            router.get(
                                                route("host.reviews.recibidas"),
                                                { ...filters, page: p },
                                                { preserveState: true },
                                            )
                                        }
                                        className={`w-7 h-7 text-xs rounded-lg font-medium transition ${
                                            p === reviews.current_page
                                                ? "bg-brand-primary text-brand-gold"
                                                : "hover:bg-gray-100 text-gray-500"
                                        }`}
                                    >
                                        {p}
                                    </button>
                                ))}
                                <button
                                    onClick={() =>
                                        router.get(
                                            reviews.next_page_url,
                                            {},
                                            { preserveState: true },
                                        )
                                    }
                                    disabled={!reviews.next_page_url}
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

            {/* Modal */}
            {selectedReview && (
                <ReviewModal
                    review={selectedReview}
                    onClose={() => setSelectedReview(null)}
                />
            )}
        </div>
    );
}

Recibidas.layout = (page) => <DashboardLayout>{page}</DashboardLayout>;
