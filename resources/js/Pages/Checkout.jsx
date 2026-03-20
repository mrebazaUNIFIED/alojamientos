import { useState, useEffect } from "react";
import { Link, usePage } from "@inertiajs/react";
import Breadcrumb from "@/Components/ui/Breadcrumb";
import Layout from "./Layout";
import useCheckoutStore from "@/stores/useCheckoutStore";
import useToastStore from "@/stores/useToastStore";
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
                    {checkoutData?.property?.latitude && checkoutData?.property?.longitude ? (
                        <iframe
                            src={`https://www.openstreetmap.org/export/embed.html?bbox=${checkoutData.property.longitude - 0.005},${checkoutData.property.latitude - 0.005},${checkoutData.property.longitude + 0.005},${checkoutData.property.latitude + 0.005}&layer=mapnik&marker=${checkoutData.property.latitude},${checkoutData.property.longitude}`}
                            style={{
                                width: "100%",
                                height: "100%",
                                border: "none",
                                opacity: loaded ? 1 : 0,
                                transition: "opacity 0.4s",
                            }}
                            onLoad={() => setLoaded(true)}
                        />
                    ) : (
                        <iframe
                            src={`https://www.openstreetmap.org/export/embed.html?bbox=-77.04,-12.13,-77.02,-12.11&layer=mapnik&marker=-12.12,-77.03`}
                            style={{
                                width: "100%",
                                height: "100%",
                                border: "none",
                                opacity: loaded ? 1 : 0,
                                transition: "opacity 0.4s",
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
/* ─────────────────────────────────────────
   Confirm Modal
───────────────────────────────────────── */
function ConfirmModal({ onClose, onSuccess }) {
    const { checkoutData } = useCheckoutStore();
    const [guestName, setGuestName] = useState(auth.user?.name || "");
    const [phone, setPhone] = useState(auth.user?.phone || "");
    const [arrivalTime, setArrivalTime] = useState("");

    const handleSubmit = async () => {
        setStep("processing");
        try {
            const response = await axios.post('/checkout', {
                property_id: checkoutData.property.id,
                room_type_id: checkoutData.room.id,
                check_in: checkoutData.dates.checkIn,
                check_out: checkoutData.dates.checkOut,
                guests: checkoutData.guests,
                subtotal: checkoutData.pricing.subtotal,
                platform_fee: checkoutData.pricing.guestFee,
                total: checkoutData.pricing.total,
                guest_name: guestName,
                phone: phone,
                arrival_time: arrivalTime,
            });

            onSuccess(response.data.reservation);
        } catch (error) {
            console.error("Error al confirmar la reserva", error);
            alert("Hubo un error al procesar su reserva. Por favor intente nuevamente.");
            setStep("confirm");
        }
    };

    return (
        <div className="modal-overlay fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
            <div className="modal-box bg-white rounded-[2rem] overflow-hidden w-full max-w-md shadow-2xl">
                {step === "confirm" && (
                    <div className="p-8 text-center">
                        <div className="w-20 h-20 bg-brand-primary/10 text-brand-primary rounded-full flex items-center justify-center mx-auto mb-6">
                            <span className="material-symbols-outlined text-4xl">verified_user</span>
                        </div>
                        <h3 className="text-2xl font-black text-slate-900 mb-2">Confirmar Reserva</h3>
                        <p className="text-slate-500 mb-8 leading-relaxed">
                            Al confirmar, tu habitación quedará asegurada. <br />
                            <strong>Recuerda que el pago se realiza directamente en el alojamiento.</strong>
                        </p>
                        
                        <div className="space-y-4 mb-8 text-left">
                            <div className="space-y-1">
                                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Nombre o Alias (Opcional)</label>
                                <input 
                                    type="text" 
                                    value={guestName}
                                    onChange={(e) => setGuestName(e.target.value)}
                                    placeholder="Cómo quieres que te llamen"
                                    className="w-full px-4 py-3 rounded-xl bg-slate-50 border-none focus:ring-2 focus:ring-brand-primary/20 text-sm font-bold"
                                />
                            </div>
                            <div className="grid grid-cols-2 gap-3">
                                <div className="space-y-1">
                                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Celular</label>
                                    <input 
                                        type="tel" 
                                        value={phone}
                                        onChange={(e) => setPhone(e.target.value)}
                                        placeholder="Ej: 999 000 000"
                                        className="w-full px-4 py-3 rounded-xl bg-slate-50 border-none focus:ring-2 focus:ring-brand-primary/20 text-sm font-bold"
                                    />
                                </div>
                                <div className="space-y-1">
                                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Hora de Llegada</label>
                                    <input 
                                        type="time" 
                                        value={arrivalTime}
                                        onChange={(e) => setArrivalTime(e.target.value)}
                                        className="w-full px-4 py-3 rounded-xl bg-slate-50 border-none focus:ring-2 focus:ring-brand-primary/20 text-sm font-bold"
                                    />
                                </div>
                            </div>
                        </div>

                        <div className="bg-slate-50 rounded-2xl p-4 mb-8 text-left space-y-2">
                            <div className="flex justify-between text-sm">
                                <span className="text-slate-500">Total a pagar:</span>
                                <span className="font-bold text-slate-900">S/{checkoutData.pricing.total.toFixed(2)}</span>
                            </div>
                        </div>

                        <div className="flex gap-3">
                            <button 
                                onClick={onClose}
                                className="flex-1 px-6 py-4 rounded-xl font-bold text-slate-600 bg-slate-100 hover:bg-slate-200 transition-colors"
                            >
                                Cancelar
                            </button>
                            <button 
                                onClick={handleSubmit}
                                className="flex-[2] px-6 py-4 rounded-xl font-bold text-white bg-brand-primary shadow-lg shadow-brand-primary/30 hover:brightness-110 active:scale-95 transition-all"
                            >
                                Confirmar ahora
                            </button>
                        </div>
                    </div>
                )}

                {step === "processing" && (
                    <div className="p-12 text-center">
                        <div className="spin-anim w-16 h-16 border-4 border-slate-100 border-t-brand-primary rounded-full mx-auto mb-6"></div>
                        <p className="font-black text-xl text-slate-900">Procesando reserva...</p>
                        <p className="text-slate-500 mt-2">Estamos asegurando tu espacio.</p>
                    </div>
                )}
            </div>
        </div>
    );
}

/* ─────────────────────────────────────────
   Digital Ticket (SVG Based)
───────────────────────────────────────── */
function DigitalTicket({ reservation, onClose }) {
    if (!reservation) return null;

    return (
        <div className="modal-overlay fixed inset-0 z-[60] flex items-center justify-center bg-black/80 backdrop-blur-md p-4 animate-fade-in">
            <div className="modal-box w-full max-w-lg bg-transparent relative overflow-visible">
                {/* SVG Ticket */}
                <svg viewBox="0 0 500 750" className="w-full h-auto drop-shadow-[0_20px_50px_rgba(0,0,0,0.5)]">
                    <defs>
                        <clipPath id="ticketClip">
                            <path d="M0 20C0 9 9 0 20 0H480C491 0 500 9 500 20V520C500 531 491 540 480 540C469 540 460 549 460 560C460 571 469 580 480 580C491 580 500 589 500 600V730C500 741 491 750 480 750H20C9 750 0 741 0 730V600C0 589 9 580 20 580C31 580 40 571 40 560C40 549 31 540 20 540C9 540 0 531 0 520V20Z" />
                        </clipPath>
                        <linearGradient id="grad1" x1="0%" y1="0%" x2="100%" y2="100%">
                            <stop offset="0%" style={{ stopColor: '#ffffff', stopOpacity: 1 }} />
                            <stop offset="100%" style={{ stopColor: '#f8fafc', stopOpacity: 1 }} />
                        </linearGradient>
                    </defs>
                    
                    <g clipPath="url(#ticketClip)">
                        <rect width="500" height="750" fill="url(#grad1)" />
                        
                        {/* Header Background */}
                        <rect width="500" height="180" fill="#1e3a8a" />
                        <image 
                            href="https://images.unsplash.com/photo-1566665797739-1674de7a421a?auto=format&fit=crop&q=80&w=800"
                            width="500" height="180" preserveAspectRatio="xMidYMid slice" opacity="0.4"
                        />
                        
                        {/* Logo / Title */}
                        <text x="50%" y="80" textAnchor="middle" fill="white" fontSize="28" fontWeight="900" letterSpacing="2">KOVA-GO</text>
                        <text x="50%" y="110" textAnchor="middle" fill="#93c5fd" fontSize="12" fontWeight="700">CONFIRMACIÓN DE RESERVA</text>
                        
                        {/* Content */}
                        <g transform="translate(40, 220)">
                            {/* Reservation Code */}
                            <text x="0" y="0" fill="#64748b" fontSize="10" fontWeight="700">CÓDIGO DE RESERVA</text>
                            <text x="0" y="25" fill="#0f172a" fontSize="22" fontWeight="900">{reservation.code}</text>
                            
                            {/* Property */}
                            <g transform="translate(0, 70)">
                                <text x="0" y="0" fill="#64748b" fontSize="10" fontWeight="700">ALOJAMIENTO</text>
                                <text x="0" y="22" fill="#0f172a" fontSize="16" fontWeight="800">{reservation.property?.name}</text>
                                <text x="0" y="38" fill="#64748b" fontSize="11" width="400">{reservation.property?.address}</text>
                            </g>
                            
                            {/* Dates */}
                            <g transform="translate(0, 150)">
                                <g>
                                    <text x="0" y="0" fill="#64748b" fontSize="10" fontWeight="700">CHECK-IN</text>
                                    <text x="0" y="20" fill="#0f172a" fontSize="14" fontWeight="700">{new Date(reservation.check_in).toLocaleDateString()}</text>
                                </g>
                                <g transform="translate(200, 0)">
                                    <text x="0" y="0" fill="#64748b" fontSize="10" fontWeight="700">CHECK-OUT</text>
                                    <text x="0" y="20" fill="#0f172a" fontSize="14" fontWeight="700">{new Date(reservation.check_out).toLocaleDateString()}</text>
                                </g>
                            </g>
                            
                            {/* Guest & Guests Count */}
                            <g transform="translate(0, 210)">
                                <g>
                                    <text x="0" y="0" fill="#64748b" fontSize="10" fontWeight="700">HUÉSPED</text>
                                    <text x="0" y="20" fill="#0f172a" fontSize="14" fontWeight="700">{reservation.guest?.name}</text>
                                </g>
                                <g transform="translate(200, 0)">
                                    <text x="0" y="0" fill="#64748b" fontSize="10" fontWeight="700">PERSONAJES</text>
                                    <text x="0" y="20" fill="#0f172a" fontSize="14" fontWeight="700">{reservation.guests_count} Personas</text>
                                </g>
                            </g>
                        </g>

                        {/* Divider Dot Line */}
                        <line x1="40" y1="560" x2="460" y2="560" stroke="#e2e8f0" strokeWidth="2" strokeDasharray="5,5" />
                        
                        {/* Footer / QR Section */}
                        <g transform="translate(40, 600)">
                            <text x="0" y="10" fill="#64748b" fontSize="10" fontWeight="700">TOTAL A PAGAR AL LLEGAR</text>
                            <text x="0" y="45" fill="#1e3a8a" fontSize="32" fontWeight="900">S/{Number(reservation.total).toFixed(2)}</text>
                            
                            {/* Fake QR Placeholder */}
                            <g transform="translate(320, -10)">
                                <rect width="100" height="100" fill="#f1f5f9" rx="8" />
                                <rect x="10" y="10" width="80" height="80" fill="transparent" stroke="#1e3a8a" strokeWidth="2" strokeDasharray="4,2" />
                                <text x="50" y="60" textAnchor="middle" fill="#1e3a8a" fontSize="10" fontWeight="700">QR CODE</text>
                            </g>
                        </g>
                    </g>
                </svg>
                
                {/* Close/Download Button */}
                <div className="mt-8 flex justify-center gap-4">
                    <button 
                        onClick={() => window.print()} 
                        className="bg-white text-slate-900 px-6 py-3 rounded-full font-bold shadow-xl hover:bg-slate-50 transition-all flex items-center gap-2"
                    >
                        <span className="material-symbols-outlined text-xl">print</span>
                        Imprimir Ticket
                    </button>
                    <button 
                        onClick={onClose} 
                        className="bg-brand-primary text-white px-8 py-3 rounded-full font-bold shadow-xl hover:brightness-110 transition-all"
                    >
                        Finalizar
                    </button>
                </div>
            </div>
        </div>
    );
}

/* ─────────────────────────────────────────
   Page
───────────────────────────────────────── */
export default function CheckoutPage() {
    const { checkoutData } = useCheckoutStore();
    const { auth } = usePage().props;
    const [showMap, setShowMap] = useState(false);
    const [showConfirm, setShowConfirm] = useState(false);
    const [reservationData, setReservationData] = useState(null);
    const [booked, setBooked] = useState(false);

    // 1. Auth Check
    if (!auth.user) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-slate-50 flex-col gap-6 p-6 text-center">
                <div className="w-24 h-24 bg-brand-primary/10 text-brand-primary rounded-full flex items-center justify-center mb-2">
                    <span className="material-symbols-outlined text-5xl">lock</span>
                </div>
                <div>
                    <h2 className="text-2xl font-black text-slate-900 mb-2">Inicia sesión para continuar</h2>
                    <p className="text-slate-500 max-w-sm mx-auto">
                        Para asegurar tu reserva, necesitas estar identificado en Kova-Go.
                    </p>
                </div>
                <div className="flex gap-4">
                    <Link href="/" className="px-8 py-3 rounded-full font-bold text-slate-600 bg-white border border-slate-200">
                        Volver
                    </Link>
                    <Link href="/login" className="px-8 py-3 rounded-full font-bold text-white bg-brand-primary shadow-lg shadow-brand-primary/30">
                        Iniciar Sesión
                    </Link>
                </div>
            </div>
        );
    }

    // 2. No Data Check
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
    const formatD = (d) => {
        if (!d) return '';
        const dateObj = typeof d === 'string' ? new Date(d + (d.includes('T') ? '' : 'T00:00:00')) : d;
        return new Intl.DateTimeFormat('es-ES', { day: 'numeric', month: 'short', year: 'numeric' }).format(dateObj);
    };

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
            {showConfirm && (
                <ConfirmModal
                    onClose={() => setShowConfirm(false)}
                    onSuccess={(data) => {
                        setReservationData(data);
                        setBooked(true);
                        setShowConfirm(false);
                    }}
                />
            )}
            {booked && (
                <DigitalTicket 
                    reservation={reservationData} 
                    onClose={() => {
                        setBooked(false);
                        window.location.href = "/"; 
                    }} 
                />
            )}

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
                                            <span>Wi-Fi de alta velocidad gratuito</span>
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
                                    Detalles de la Reserva
                                </h2>
                            </div>
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                                <div className="space-y-1">
                                    <p className="text-slate-500 text-xs font-semibold uppercase tracking-wider">
                                        Fechas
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
                                        Huéspedes
                                    </p>
                                    <div className="flex items-center gap-2">
                                        <span className="material-symbols-outlined text-brand-primary text-sm">
                                            group
                                        </span>
                                        <p className="text-slate-900 font-medium">
                                            {guests} {guests > 1 ? 'Personas' : 'Persona'}
                                        </p>
                                    </div>
                                </div>
                                <div className="space-y-1">
                                    <p className="text-slate-500 text-xs font-semibold uppercase tracking-wider">
                                        Tipo de Habitación    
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
                                Resumen de Precio
                            </h3>
                            <div className="space-y-1">
                                <div className="fee-row flex justify-between text-slate-600 px-2 py-2">
                                    <span>{pricing.nights} noches × S/{(pricing.subtotal / pricing.nights).toFixed(2)}</span>
                                    <span>S/{pricing.subtotal.toFixed(2)}</span>
                                </div>
                                <div className="fee-row flex justify-between text-slate-600 px-2 py-2">
                                    <span>Cargo por huesped</span>
                                    <span>S/{pricing.guestFee.toFixed(2)}</span>
                                </div>
                                <div className="fee-row flex justify-between text-slate-600 px-2 py-2">
                                    <span>Impuestos y tasas</span>
                                    <span>S/{pricing.taxes.toFixed(2)}</span>
                                </div>
                                <hr className="border-slate-100 my-2" />
                                <div className="flex justify-between text-xl font-bold text-slate-900 px-2">
                                    <span>Total (S/)</span>
                                    <span className="text-brand-primary">
                                        S/{pricing.total.toFixed(2)}
                                    </span>
                                </div>
                            </div>

                            <button
                                className={`pay-btn${booked ? " done" : ""} my-5 w-full font-bold py-4 rounded-lg shadow-lg`}
                                onClick={() => !booked && setShowConfirm(true)}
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
                                    "Confirmar Reserva Ahora"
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
