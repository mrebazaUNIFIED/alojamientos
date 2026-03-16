import { useState } from "react";
import Breadcrumb from "@/Components/ui/Breadcrumb";
import Layout from "./Layout";
import useCheckoutStore from "@/stores/useCheckoutStore";
import axios from "axios";

/* ─────────────────────────────────────────
   Animated SVG checkmark
───────────────────────────────────────── */
function CheckCircle({ size = 24 }) {
    return (
        <svg
            width={size}
            height={size}
            viewBox="0 0 52 52"
            style={{ display: "block" }}
        >
            <style>{`
                @keyframes circleDraw { from { stroke-dashoffset:157 } to { stroke-dashoffset:0 } }
                @keyframes checkDraw  { from { stroke-dashoffset:48  } to { stroke-dashoffset:0 } }
            `}</style>
            <circle
                cx="26"
                cy="26"
                r="25"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                style={{
                    strokeDasharray: 157,
                    strokeDashoffset: 157,
                    animation: "circleDraw 0.4s ease forwards",
                }}
            />
            <path
                fill="none"
                stroke="currentColor"
                strokeWidth="3.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M14 27l8 8 16-16"
                style={{
                    strokeDasharray: 48,
                    strokeDashoffset: 48,
                    animation: "checkDraw 0.4s 0.3s ease forwards",
                }}
            />
        </svg>
    );
}

/* ─────────────────────────────────────────
   Map Modal
───────────────────────────────────────── */
function MapModal({ onClose }) {
    const { checkoutData } = useCheckoutStore();
    const [loaded, setLoaded] = useState(false);
    const address = checkoutData?.property?.address || "Malecon de la Reserva 1035, Lima";

    return (
        <div
            className="modal-overlay"
            onClick={onClose}
            style={{
                position: "fixed",
                inset: 0,
                zIndex: 50,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                background: "rgba(0,0,0,0.55)",
                backdropFilter: "blur(4px)",
            }}
        >
            <div
                className="modal-box"
                onClick={(e) => e.stopPropagation()}
                style={{
                    background: "white",
                    borderRadius: 20,
                    overflow: "hidden",
                    width: "92%",
                    maxWidth: 560,
                    boxShadow: "0 32px 80px rgba(0,0,0,0.25)",
                }}
            >
                <div
                    style={{
                        padding: "14px 18px",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        borderBottom: "1px solid #f1f5f9",
                    }}
                >
                    <div>
                        <p
                            style={{
                                fontWeight: 700,
                                fontSize: 15,
                                color: "#0f172a",
                                margin: 0,
                            }}
                        >
                            Ubicación del Hotel
                        </p>
                        <p
                            style={{
                                fontSize: 12,
                                color: "#64748b",
                                margin: 0,
                            }}
                        >
                            {address}
                        </p>
                    </div>
                    <button
                        onClick={onClose}
                        style={{
                            background: "#f1f5f9",
                            border: "none",
                            borderRadius: "50%",
                            width: 30,
                            height: 30,
                            cursor: "pointer",
                            fontSize: 17,
                            color: "#64748b",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                        }}
                    >
                        ×
                    </button>
                </div>

                <div style={{ position: "relative", height: 300 }}>
                    {!loaded && (
                        <div
                            style={{
                                position: "absolute",
                                inset: 0,
                                background: "#f8fafc",
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "center",
                            }}
                        >
                            <div
                                className="spin-anim"
                                style={{
                                    width: 34,
                                    height: 34,
                                    border: "3px solid #e2e8f0",
                                    borderTopColor: "#1a56db",
                                    borderRadius: "50%",
                                }}
                            />
                        </div>
                    )}
                    <iframe
                        src={`https://www.google.com/maps/embed/v1/place?key=REPLACE_WITH_YOUR_KEY&q=${encodeURIComponent(address)}`}
                        style={{
                            width: "100%",
                            height: "100%",
                            border: "none",
                            opacity: loaded ? 1 : 0,
                            transition: "opacity 0.4s",
                        }}
                        onLoad={() => setLoaded(true)}
                    />
                    {/* Fallback description if key is missing or simple OSM embed */}
                    {!loaded && (
                         <iframe
                            src={`https://www.openstreetmap.org/export/embed.html?bbox=-77.04,-12.13,-77.02,-12.11&layer=mapnik&marker=${encodeURIComponent(address)}`}
                            style={{
                                width: "100%",
                                height: "100%",
                                border: "none"
                            }}
                            onLoad={() => setLoaded(true)}
                        />
                    )}
                </div>

                <div style={{ padding: "12px 18px", display: "flex", gap: 10 }}>
                    <a
                        href={`https://www.google.com/maps/place/${encodeURIComponent(address)}`}
                        target="_blank"
                        rel="noreferrer"
                        style={{
                            flex: 1,
                            background: "#1a56db",
                            color: "white",
                            textAlign: "center",
                            padding: "10px",
                            borderRadius: 10,
                            fontWeight: 700,
                            fontSize: 14,
                            textDecoration: "none",
                        }}
                    >
                        Abrir en Google Maps
                    </a>
                    <button
                        onClick={onClose}
                        style={{
                            flex: 1,
                            background: "#f1f5f9",
                            color: "#374151",
                            border: "none",
                            borderRadius: 10,
                            fontWeight: 700,
                            fontSize: 14,
                            cursor: "pointer",
                        }}
                    >
                        Cerrar
                    </button>
                </div>
            </div>
        </div>
    );
}

/* ─────────────────────────────────────────
   Payment Modal
───────────────────────────────────────── */
function PaymentModal({ onClose, onSuccess }) {
    const { checkoutData } = useCheckoutStore();
    const [step, setStep] = useState("form");
    const [card, setCard] = useState({
        email: "",
        number: "",
        name: "",
        expiry: "",
        cvv: "",
    });
    const [errors, setErrors] = useState({});
    const [focused, setFocused] = useState(null);

    const formatCard = (v) =>
        v
            .replace(/\D/g, "")
            .slice(0, 16)
            .replace(/(.{4})/g, "$1 ")
            .trim();
    const formatExpiry = (v) => {
        const d = v.replace(/\D/g, "").slice(0, 4);
        return d.length >= 3 ? d.slice(0, 2) + "/" + d.slice(2) : d;
    };

    const validate = () => {
        const e = {};
        if (!card.email.trim() || !/^\S+@\S+\.\S+$/.test(card.email))
            e.email = "Correo electrónico requerido e válido";
        if (card.number.replace(/\s/g, "").length < 16)
            e.number = "Número inválido";
        if (!card.name.trim()) e.name = "Nombre requerido";
        if (card.expiry.length < 5) e.expiry = "Fecha inválida";
        if (card.cvv.length < 3) e.cvv = "CVV inválido";
        setErrors(e);
        return Object.keys(e).length === 0;
    };

    const handleSubmit = async () => {
        if (!validate()) return;
        setStep("processing");

        try {
            await axios.post('/checkout', {
                property_id: checkoutData.property.id,
                room_type_id: checkoutData.room.id,
                check_in: checkoutData.dates.checkIn.toISOString().split("T")[0],
                check_out: checkoutData.dates.checkOut.toISOString().split("T")[0],
                guests: checkoutData.guests,
                contact_email: card.email,
                contact_name: card.name,
                subtotal: checkoutData.pricing.subtotal,
                guest_fee: checkoutData.pricing.guestFee,
                taxes: checkoutData.pricing.taxes,
                total_price: checkoutData.pricing.total,
            });

            setStep("success");
            setTimeout(() => {
                onSuccess();
                onClose();
            }, 2000);
        } catch (error) {
            console.error("Error al confirmar la reserva", error);
            alert("Hubo un error al procesar el pago. Por favor intente nuevamente.");
            setStep("form");
        }
    };

    const inp = (field) => ({
        width: "100%",
        padding: "10px 14px",
        borderRadius: 10,
        fontSize: 14,
        outline: "none",
        boxSizing: "border-box",
        fontFamily: "inherit",
        border: `2px solid ${errors[field] ? "#ef4444" : focused === field ? "#1a56db" : "#e2e8f0"}`,
        transition: "border-color 0.2s",
    });

    return (
        <div
            className="modal-overlay"
            onClick={step === "form" ? onClose : undefined}
            style={{
                position: "fixed",
                inset: 0,
                zIndex: 50,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                background: "rgba(0,0,0,0.55)",
                backdropFilter: "blur(4px)",
            }}
        >
            <div
                className="modal-box"
                onClick={(e) => e.stopPropagation()}
                style={{
                    background: "white",
                    borderRadius: 20,
                    overflow: "hidden",
                    width: "92%",
                    maxWidth: 430,
                    boxShadow: "0 32px 80px rgba(0,0,0,0.25)",
                }}
            >
                {step === "form" && (
                    <>
                        <div
                            style={{
                                padding: "18px 22px",
                                borderBottom: "1px solid #f1f5f9",
                                display: "flex",
                                justifyContent: "space-between",
                                alignItems: "center",
                            }}
                        >
                            <div>
                                <p
                                    style={{
                                        fontWeight: 800,
                                        fontSize: 17,
                                        color: "#0f172a",
                                        margin: 0,
                                    }}
                                >
                                    Pago Seguro 🔒
                                </p>
                                <p
                                    style={{
                                        fontSize: 13,
                                        color: "#64748b",
                                        margin: 0,
                                    }}
                                >
                                    Total:{" "}
                                    <strong style={{ color: "#0f172a" }}>
                                        US${checkoutData.pricing.total.toFixed(2)}
                                    </strong>
                                </p>
                            </div>
                            <button
                                onClick={onClose}
                                style={{
                                    background: "#f1f5f9",
                                    border: "none",
                                    borderRadius: "50%",
                                    width: 30,
                                    height: 30,
                                    cursor: "pointer",
                                    fontSize: 17,
                                    color: "#64748b",
                                    display: "flex",
                                    alignItems: "center",
                                    justifyContent: "center",
                                }}
                            >
                                ×
                            </button>
                        </div>

                        <div
                            style={{
                                padding: "20px 22px",
                                display: "flex",
                                flexDirection: "column",
                                gap: 14,
                            }}
                        >
                            <div>
                                <label
                                    style={{
                                        fontSize: 11,
                                        fontWeight: 700,
                                        color: "#475569",
                                        display: "block",
                                        marginBottom: 5,
                                        letterSpacing: "0.06em",
                                    }}
                                >
                                    CORREO ELECTRÓNICO DE CONTACTO
                                </label>
                                <input
                                    type="email"
                                    placeholder="juan@ejemplo.com"
                                    value={card.email}
                                    onChange={(e) =>
                                        setCard((c) => ({
                                            ...c,
                                            email: e.target.value,
                                        }))
                                    }
                                    onFocus={() => setFocused("email")}
                                    onBlur={() => setFocused(null)}
                                    style={inp("email")}
                                />
                                {errors.email && (
                                    <p
                                        style={{
                                            fontSize: 11,
                                            color: "#ef4444",
                                            margin: "4px 0 0",
                                        }}
                                    >
                                        {errors.email}
                                    </p>
                                )}
                            </div>
                            <div>
                                <label
                                    style={{
                                        fontSize: 11,
                                        fontWeight: 700,
                                        color: "#475569",
                                        display: "block",
                                        marginBottom: 5,
                                        letterSpacing: "0.06em",
                                    }}
                                >
                                    NÚMERO DE TARJETA
                                </label>
                                <input
                                    placeholder="1234 5678 9012 3456"
                                    value={card.number}
                                    onChange={(e) =>
                                        setCard((c) => ({
                                            ...c,
                                            number: formatCard(e.target.value),
                                        }))
                                    }
                                    onFocus={() => setFocused("number")}
                                    onBlur={() => setFocused(null)}
                                    style={inp("number")}
                                />
                                {errors.number && (
                                    <p
                                        style={{
                                            fontSize: 11,
                                            color: "#ef4444",
                                            margin: "4px 0 0",
                                        }}
                                    >
                                        {errors.number}
                                    </p>
                                )}
                            </div>
                            <div>
                                <label
                                    style={{
                                        fontSize: 11,
                                        fontWeight: 700,
                                        color: "#475569",
                                        display: "block",
                                        marginBottom: 5,
                                        letterSpacing: "0.06em",
                                    }}
                                >
                                    NOMBRE EN LA TARJETA
                                </label>
                                <input
                                    placeholder="Juan García"
                                    value={card.name}
                                    onChange={(e) =>
                                        setCard((c) => ({
                                            ...c,
                                            name: e.target.value,
                                        }))
                                    }
                                    onFocus={() => setFocused("name")}
                                    onBlur={() => setFocused(null)}
                                    style={inp("name")}
                                />
                                {errors.name && (
                                    <p
                                        style={{
                                            fontSize: 11,
                                            color: "#ef4444",
                                            margin: "4px 0 0",
                                        }}
                                    >
                                        {errors.name}
                                    </p>
                                )}
                            </div>
                            <div
                                style={{
                                    display: "grid",
                                    gridTemplateColumns: "1fr 1fr",
                                    gap: 12,
                                }}
                            >
                                <div>
                                    <label
                                        style={{
                                            fontSize: 11,
                                            fontWeight: 700,
                                            color: "#475569",
                                            display: "block",
                                            marginBottom: 5,
                                            letterSpacing: "0.06em",
                                        }}
                                    >
                                        VENCIMIENTO
                                    </label>
                                    <input
                                        placeholder="MM/AA"
                                        value={card.expiry}
                                        onChange={(e) =>
                                            setCard((c) => ({
                                                ...c,
                                                expiry: formatExpiry(
                                                    e.target.value,
                                                ),
                                            }))
                                        }
                                        onFocus={() => setFocused("expiry")}
                                        onBlur={() => setFocused(null)}
                                        style={inp("expiry")}
                                    />
                                    {errors.expiry && (
                                        <p
                                            style={{
                                                fontSize: 11,
                                                color: "#ef4444",
                                                margin: "4px 0 0",
                                            }}
                                        >
                                            {errors.expiry}
                                        </p>
                                    )}
                                </div>
                                <div>
                                    <label
                                        style={{
                                            fontSize: 11,
                                            fontWeight: 700,
                                            color: "#475569",
                                            display: "block",
                                            marginBottom: 5,
                                            letterSpacing: "0.06em",
                                        }}
                                    >
                                        CVV
                                    </label>
                                    <input
                                        placeholder="123"
                                        value={card.cvv}
                                        onChange={(e) =>
                                            setCard((c) => ({
                                                ...c,
                                                cvv: e.target.value
                                                    .replace(/\D/g, "")
                                                    .slice(0, 4),
                                            }))
                                        }
                                        onFocus={() => setFocused("cvv")}
                                        onBlur={() => setFocused(null)}
                                        style={inp("cvv")}
                                    />
                                    {errors.cvv && (
                                        <p
                                            style={{
                                                fontSize: 11,
                                                color: "#ef4444",
                                                margin: "4px 0 0",
                                            }}
                                        >
                                            {errors.cvv}
                                        </p>
                                    )}
                                </div>
                            </div>
                            <button
                                onClick={handleSubmit}
                                className="confirm-btn"
                                style={{
                                    background:
                                        "linear-gradient(135deg,#1a56db,#1e40af)",
                                    color: "white",
                                    border: "none",
                                    borderRadius: 12,
                                    padding: "14px",
                                    fontWeight: 800,
                                    fontSize: 15,
                                    cursor: "pointer",
                                    fontFamily: "inherit",
                                    boxShadow:
                                        "0 4px 20px rgba(26,86,219,0.35)",
                                }}
                            >
                                Confirmar Pago — US${checkoutData.pricing.total.toFixed(2)}
                            </button>
                            <p
                                style={{
                                    textAlign: "center",
                                    fontSize: 11,
                                    color: "#94a3b8",
                                    margin: 0,
                                }}
                            >
                                SSL 256-bit · Pago 100% seguro
                            </p>
                        </div>
                    </>
                )}

                {step === "processing" && (
                    <div style={{ padding: 52, textAlign: "center" }}>
                        <div
                            className="spin-anim"
                            style={{
                                width: 56,
                                height: 56,
                                border: "4px solid #e2e8f0",
                                borderTopColor: "#1a56db",
                                borderRadius: "50%",
                                margin: "0 auto 20px",
                            }}
                        />
                        <p
                            style={{
                                fontWeight: 800,
                                fontSize: 18,
                                color: "#0f172a",
                                margin: "0 0 6px",
                            }}
                        >
                            Procesando Pago...
                        </p>
                        <p
                            style={{
                                color: "#64748b",
                                margin: 0,
                                fontSize: 14,
                            }}
                        >
                            Por favor no cierres esta ventana
                        </p>
                    </div>
                )}

                {step === "success" && (
                    <div style={{ padding: 52, textAlign: "center" }}>
                        <div
                            style={{
                                color: "#22c55e",
                                margin: "0 auto 18px",
                                width: 60,
                                height: 60,
                            }}
                        >
                            <CheckCircle size={60} />
                        </div>
                        <p
                            style={{
                                fontWeight: 800,
                                fontSize: 20,
                                color: "#0f172a",
                                margin: "0 0 6px",
                            }}
                        >
                            ¡Reserva Confirmada!
                        </p>
                        <p
                            style={{
                                color: "#64748b",
                                margin: "0 0 4px",
                                fontSize: 14,
                            }}
                        >
                            Tu pago fue procesado exitosamente
                        </p>
                        <p
                            style={{
                                color: "#22c55e",
                                fontWeight: 700,
                                margin: 0,
                                fontSize: 13,
                            }}
                        >
                            Redirigiendo...
                        </p>
                    </div>
                )}
            </div>
        </div>
    );
}

/* ─────────────────────────────────────────
   Success Toast
───────────────────────────────────────── */
function SuccessToast({ onDismiss }) {
    return (
        <div
            className="toast-slide"
            style={{
                position: "fixed",
                top: 20,
                left: "50%",
                transform: "translateX(-50%)",
                zIndex: 60,
                background: "linear-gradient(135deg,#22c55e,#16a34a)",
                color: "white",
                borderRadius: 14,
                padding: "14px 20px",
                boxShadow: "0 8px 30px rgba(34,197,94,0.4)",
                display: "flex",
                alignItems: "center",
                gap: 14,
                minWidth: 300,
            }}
        >
            <div style={{ color: "white", flexShrink: 0 }}>
                <CheckCircle size={32} />
            </div>
            <div>
                <p style={{ fontWeight: 800, margin: 0, fontSize: 15 }}>
                    ¡Reserva Confirmada!
                </p>
                <p style={{ margin: 0, fontSize: 12, opacity: 0.9 }}>
                    Recibirás un correo de confirmación pronto
                </p>
            </div>
            <button
                onClick={onDismiss}
                style={{
                    background: "rgba(255,255,255,0.25)",
                    border: "none",
                    borderRadius: 8,
                    color: "white",
                    padding: "4px 10px",
                    cursor: "pointer",
                    fontWeight: 700,
                    fontSize: 16,
                    marginLeft: "auto",
                }}
            >
                ×
            </button>
        </div>
    );
}

/* ─────────────────────────────────────────
   Page
───────────────────────────────────────── */
export default function CheckoutPage() {
    const { checkoutData } = useCheckoutStore();
    const [showMap, setShowMap] = useState(false);
    const [showPayment, setShowPayment] = useState(false);
    const [booked, setBooked] = useState(false);

    // Si no hay datos, redirigir a inicio o mostrar mensaje
    if (!checkoutData) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-gray-50 flex-col gap-4">
                <p className="text-gray-600 font-medium">No hay una reserva activa en curso.</p>
                <Link href="/" className="bg-brand-primary text-white px-6 py-2 rounded-lg font-bold">
                    Volver al Inicio
                </Link>
            </div>
        );
    }

    const { property, room, dates, guests, pricing } = checkoutData;
    const formatD = (d) => d ? new Intl.DateTimeFormat('es-ES', { day: 'numeric', month: 'short', year: 'numeric' }).format(d) : '';

    return (
        <>
            <style>{`
                @keyframes fadeIn   { from{opacity:0} to{opacity:1} }
                @keyframes slideUp  { from{transform:translateY(30px);opacity:0} to{transform:translateY(0);opacity:1} }
                @keyframes toastIn  { from{transform:translateX(-50%) translateY(-16px);opacity:0} to{transform:translateX(-50%) translateY(0);opacity:1} }
                @keyframes spin     { to{transform:rotate(360deg)} }
                @keyframes fadeInUp { from{opacity:0;transform:translateY(14px)} to{opacity:1;transform:translateY(0)} }
                @keyframes pulse    { 0%,100%{box-shadow:0 4px 20px rgba(26,86,219,0.35)} 50%{box-shadow:0 4px 32px rgba(26,86,219,0.6)} }

                .modal-overlay { animation:fadeIn  0.2s  ease; }
                .modal-box     { animation:slideUp 0.28s ease; }
                .toast-slide   { animation:toastIn 0.35s ease; }
                .spin-anim     { animation:spin 0.75s linear infinite; }

                .s1 { animation:fadeInUp 0.45s 0.05s ease both; }
                .s2 { animation:fadeInUp 0.45s 0.12s ease both; }
                .s3 { animation:fadeInUp 0.45s 0.00s ease both; }
                .s4 { animation:fadeInUp 0.45s 0.08s ease both; }

                .loc-btn           { transition:transform 0.15s,box-shadow 0.15s; cursor:pointer; }
                .loc-btn:hover     { transform:scale(1.05); box-shadow:0 6px 24px rgba(0,0,0,0.28)!important; }
                .loc-btn:active    { transform:scale(0.96); }

                .pay-btn           { transition:transform 0.15s,box-shadow 0.2s,background 0.3s;
                                     animation:pulse 2.2s ease-in-out infinite; }
                .pay-btn:hover     { transform:translateY(-1px); animation:none;
                                     box-shadow:0 8px 30px rgba(26,86,219,0.5)!important; }
                .pay-btn:active    { transform:scale(0.98)!important; }
                .pay-btn.done      { animation:none!important; }

                .confirm-btn       { transition:transform 0.15s,box-shadow 0.15s; }
                .confirm-btn:hover { transform:translateY(-1px); box-shadow:0 8px 28px rgba(26,86,219,0.45)!important; }
                .confirm-btn:active{ transform:scale(0.97); }

                .fee-row           { transition:background 0.15s; border-radius:8px; }
                .fee-row:hover     { background:#f8fafc; }
            `}</style>

            {showMap && <MapModal onClose={() => setShowMap(false)} />}
            {showPayment && (
                <PaymentModal
                    onClose={() => setShowPayment(false)}
                    onSuccess={() => setBooked(true)}
                />
            )}
            {booked && <SuccessToast onDismiss={() => setBooked(false)} />}

            <div className="font-display mx-auto max-w-6xl w-full px-4 md:px-6 py-8">
                <div className="mb-8">
                    <Breadcrumb
                        items={[
                            { label: "Inicio", href: "/" },
                            { label: "Perú" },
                            { label: "Lima" },
                            { label: "Resultados de la búsqueda" },
                        ]}
                    />
                    <h1 className="text-slate-900 text-3xl md:text-4xl font-black leading-tight tracking-[-0.033em] my-5">
                        Checkout, Kova-Go
                    </h1>
                    <p className="text-slate-500 text-base">
                        Complete su reserva de forma segura.
                    </p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                    {/* ── LEFT col-span-8 ── */}
                    <div className="lg:col-span-8 space-y-8">
                        {/* Hotel card */}
                        <div className="s1 flex items-center justify-center">
                            <section className="bg-white rounded-xl shadow-sm border overflow-hidden max-w-[300px]">
                                <div
                                    className="h-40 bg-cover bg-center"
                                    data-alt="Luxury hotel room with ocean view"
                                    style={{
                                        backgroundImage:
                                            'url("https://lh3.googleusercontent.com/aida-public/AB6AXuBCHE_Il51nVfIMd3Mst-owNxAMkA4myH_dyHfDmclWuKsCxYbI7L90F0IIxqVfC42V-ZKjByAqKdiI76xlZC5BcLLBvBTKt2pMDyOnu-GDBly53eV0_KdQ-tMAtBv6V4uOYnjjIcx4B9do2h-Z9Tz8kjKHeVUfqjHr2G0zE_GHRymD1TQ1qjc9I87zZncrYPNx3zrU4AphwWUPS7btefzRAzD6jSMj4Mc3MveRzYBG4ff4WuHrEfN5boyT1iKGnX9868gNhWME")',
                                    }}
                                />
                                <div className="p-6">
                                    <h3 className="text-xl font-bold mb-1">
                                        {property.name}
                                    </h3>
                                    <div className="flex items-center gap-1 mb-4">
                                        {[...Array(5)].map((_, i) => (
                                            <span key={i} className="material-symbols-outlined text-yellow-500 text-sm FILL">
                                                star
                                            </span>
                                        ))}
                                        <span className="text-xs text-slate-500 ml-1">
                                            ({property.rating || '4.5'}/5)
                                        </span>
                                    </div>
                                    <div className="space-y-3 text-sm text-slate-600">
                                        <div className="flex items-center gap-2">
                                            <span className="material-symbols-outlined text-base">
                                                location_on
                                            </span>
                                            <span>
                                                {property.address || property.location}
                                            </span>
                                        </div>
                                        <div className="flex items-center gap-2">
                                            <span className="material-symbols-outlined text-base">
                                                wifi
                                            </span>
                                            <span>Free High-Speed Wi-Fi</span>
                                        </div>
                                    </div>
                                </div>
                            </section>
                        </div>

                        {/* Booking Details */}
                        <section className="s2 bg-white rounded-xl shadow-sm border border-slate-200 p-6">
                            <div className="flex items-center gap-3 mb-6">
                                <span className="flex items-center justify-center size-8 bg-brand-primary/10 text-brand-primary rounded-full font-bold">
                                    1
                                </span>
                                <h2 className="text-xl font-bold">
                                    Booking Details
                                </h2>
                            </div>
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                                <div className="space-y-1">
                                    <p className="text-slate-500 text-xs font-semibold uppercase tracking-wider">
                                        Dates
                                    </p>
                                    <div className="flex items-center gap-2">
                                        <span className="material-symbols-outlined text-brand-primary text-sm">
                                            calendar_month
                                        </span>
                                        <p className="text-slate-900 font-medium lowercase">
                                            {formatD(dates.checkIn)} - {formatD(dates.checkOut)}
                                        </p>
                                    </div>
                                </div>
                                <div className="space-y-1">
                                    <p className="text-slate-500 text-xs font-semibold uppercase tracking-wider">
                                        Guests
                                    </p>
                                    <div className="flex items-center gap-2">
                                        <span className="material-symbols-outlined text-brand-primary text-sm">
                                            group
                                        </span>
                                        <p className="text-slate-900 font-medium">
                                            {guests} Adultos
                                        </p>
                                    </div>
                                </div>
                                <div className="space-y-1">
                                    <p className="text-slate-500 text-xs font-semibold uppercase tracking-wider">
                                        Room Type
                                    </p>
                                    <div className="flex items-center gap-2">
                                        <span className="material-symbols-outlined text-brand-primary text-sm">
                                            king_bed
                                        </span>
                                        <p className="text-slate-900 font-medium">
                                            {room.name}
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </section>
                    </div>

                    {/* ── ASIDE col-span-4 — estructura original intacta ── */}
                    <aside className="lg:col-span-4 space-y-6">
                        {/* Map thumbnail */}
                        <div className="s3 rounded-xl overflow-hidden border border-slate-200 h-48 relative">
                            <img
                                className="w-full h-full object-cover"
                                data-alt="Map showing hotel location in Lima"
                                data-location="Lima, Peru"
                                src="https://lh3.googleusercontent.com/aida-public/AB6AXuBXLWIcekXUqQK1Q_pm-sfFgwRdWFDbUCjf2EAue8ws2D04_u66EXb3Cet3jiaHfaibU9TY0vMCavD8vC_MsYvByCUpdxR1aEBaG3lSq_e3CItLOE9qjkiseFtOE8Sj1DaghroScW-Hh6pjECztPYtrDCcIk03mLPNRQdgPpLTSCw7mIKkrXEw4fF9a34gme-RC6XhET_tVu094XDJzLkZNakMxB8GucgtZFhvemsWh3E14fTN32Tu52Js-o8kqGgRsk39n_pG_"
                            />
                            <div className="absolute inset-0 bg-black/20 flex items-center justify-center">
                                {/* ← `div` → `button` para activar el modal */}
                                <button
                                    className="loc-btn bg-white px-4 py-2 rounded-full shadow-lg flex items-center gap-2"
                                    onClick={() => setShowMap(true)}
                                    style={{ border: "none" }}
                                >
                                    <span className="material-symbols-outlined text-brand-primary">
                                        near_me
                                    </span>
                                    <span className="text-sm font-bold">
                                        Ver ubicación
                                    </span>
                                </button>
                            </div>
                        </div>

                        {/* Price Summary */}
                        <div className="s4 bg-white rounded-xl shadow-sm border border-slate-200 p-6">
                            <h3 className="text-lg font-bold mb-4">
                                Price Summary
                            </h3>
                            <div className="space-y-1">
                                <div className="fee-row flex justify-between text-slate-600 px-2 py-2">
                                    <span>{pricing.nights} noches × US${(pricing.subtotal / pricing.nights).toFixed(2)}</span>
                                    <span>US${pricing.subtotal.toFixed(2)}</span>
                                </div>
                                <div className="fee-row flex justify-between text-slate-600 px-2 py-2">
                                    <span>Cargo por huesped</span>
                                    <span>US${pricing.guestFee.toFixed(2)}</span>
                                </div>
                                <div className="fee-row flex justify-between text-slate-600 px-2 py-2">
                                    <span>Impuestos y tasas</span>
                                    <span>US${pricing.taxes.toFixed(2)}</span>
                                </div>
                                <hr className="border-slate-100 my-2" />
                                <div className="flex justify-between text-xl font-bold text-slate-900 px-2">
                                    <span>Total (USD)</span>
                                    <span className="text-brand-primary">
                                        US${pricing.total.toFixed(2)}
                                    </span>
                                </div>
                            </div>

                            <button
                                className={`pay-btn${booked ? " done" : ""} my-5 w-full font-bold py-4 rounded-lg shadow-lg`}
                                onClick={() => !booked && setShowPayment(true)}
                                style={{
                                    background: booked
                                        ? "linear-gradient(135deg,#22c55e,#16a34a)"
                                        : "linear-gradient(135deg,#1a56db,#1e40af)",
                                    color: "white",
                                    border: "none",
                                    cursor: booked ? "default" : "pointer",
                                    boxShadow: booked
                                        ? "0 4px 20px rgba(34,197,94,0.4)"
                                        : "0 4px 20px rgba(26,86,219,0.35)",
                                    display: "flex",
                                    alignItems: "center",
                                    justifyContent: "center",
                                    gap: 8,
                                    fontSize: 15,
                                }}
                            >
                                {booked ? (
                                    <>
                                        <span style={{ color: "white" }}>
                                            <CheckCircle size={20} />
                                        </span>{" "}
                                        Reserva Confirmada
                                    </>
                                ) : (
                                    "Complete Payment & Book Now"
                                )}
                            </button>

                            <p className="text-center text-xs text-slate-400 mt-1">
                                🔐 SSL encriptado · Sin cargos ocultos
                            </p>
                        </div>
                    </aside>
                </div>
            </div>
        </>
    );
}

CheckoutPage.layout = (page) => <Layout children={page} />;
