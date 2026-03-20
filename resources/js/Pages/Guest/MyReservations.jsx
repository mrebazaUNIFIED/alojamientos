import React, { useState } from "react";
import Layout from "@/Pages/Layout";
import { Head, Link } from "@inertiajs/react";
import { FiCalendar, FiMapPin, FiChevronRight, FiInbox, FiStar } from "react-icons/fi";
import ReviewModal from "@/Components/modals/ReviewModal";

const StatusBadge = ({ status }) => {
    const styles = {
        pending: "bg-yellow-100 text-yellow-700 border-yellow-200",
        confirmed: "bg-green-100 text-green-700 border-green-200",
        checked_in: "bg-blue-100 text-blue-700 border-blue-200",
        checked_out: "bg-gray-100 text-gray-700 border-gray-200",
        cancelled: "bg-red-100 text-red-700 border-red-200",
    };

    const labels = {
        pending: "Pendiente",
        confirmed: "Confirmado",
        checked_in: "En estadía",
        checked_out: "Completado",
        cancelled: "Cancelado",
    };

    return (
        <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider border ${styles[status] || styles.pending}`}>
            {labels[status] || status}
        </span>
    );
};

export default function MyReservations({ reservations }) {
    const [selectedReservation, setSelectedReservation] = useState(null);
    const [isReviewModalOpen, setIsReviewModalOpen] = useState(false);

    const handleOpenReview = (e, res) => {
        e.preventDefault();
        e.stopPropagation();
        setSelectedReservation(res);
        setIsReviewModalOpen(true);
    };

    return (
        <Layout>
            <Head title="Mis Reservas" />
            
            <div className="max-w-5xl mx-auto px-4 py-12 min-h-[60vh]">
                <div className="mb-10">
                    <h1 className="text-4xl font-extrabold text-brand-navy mb-2 tracking-tighter">Mis Reservas</h1>
                    <p className="text-brand-body/60 font-medium">Gestiona tus estadías y deja tus comentarios sobre tu experiencia.</p>
                </div>

                {reservations.length === 0 ? (
                    <div className="bg-white rounded-[40px] p-20 text-center shadow-xl shadow-slate-200/50 border border-slate-100 flex flex-col items-center">
                        <div className="w-24 h-24 bg-slate-50 rounded-3xl flex items-center justify-center mb-8">
                            <FiInbox className="text-brand-orange w-12 h-12" />
                        </div>
                        <h2 className="text-3xl font-black text-brand-navy mb-4 tracking-tight">Aún no tienes reservas</h2>
                        <p className="text-slate-500 font-medium mb-10 max-w-sm mx-auto leading-relaxed">
                            Explora nuestras propiedades y encuentra el lugar ideal para tu próximo viaje.
                        </p>
                        <Link 
                            href="/" 
                            className="bg-brand-navy text-white px-10 py-5 rounded-[24px] font-black text-lg hover:bg-slate-900 transition-all shadow-xl shadow-brand-navy/20 active:scale-95"
                        >
                            Explorar Alojamientos
                        </Link>
                    </div>
                ) : (
                    <div className="space-y-6">
                        {reservations.map((res) => (
                            <div key={res.id} className="relative">
                                <Link 
                                    href={route('guest.reservations.show', res.code)}
                                    className="group flex bg-white rounded-[32px] border border-slate-100 p-6 flex-col sm:flex-row gap-8 hover:shadow-2xl hover:shadow-slate-200/50 hover:-translate-y-1 transition-all duration-500"
                                >
                                    {/* Imagen */}
                                    <div className="w-full sm:w-56 h-40 rounded-[24px] overflow-hidden shrink-0 shadow-inner">
                                        <img 
                                            src={res.property_image || "/assets/placeholders/hotel-placeholder.webp"} 
                                            alt={res.property_name}
                                            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000"
                                        />
                                    </div>

                                    {/* Contenido */}
                                    <div className="flex-1 flex flex-col justify-between py-1">
                                        <div>
                                            <div className="flex justify-between items-start mb-4">
                                                <div>
                                                    <h3 className="text-2xl font-black text-brand-navy group-hover:text-brand-orange transition-colors tracking-tight">
                                                        {res.property_name}
                                                    </h3>
                                                    <div className="flex items-center gap-1.5 mt-1">
                                                        <FiMapPin className="text-brand-orange" size={12} />
                                                        <span className="text-slate-400 text-xs font-bold uppercase tracking-widest">{res.room_type}</span>
                                                    </div>
                                                </div>
                                                <div className="flex flex-col items-end gap-2">
                                                    <StatusBadge status={res.status} />
                                                    {res.status === 'checked_out' && !res.is_reviewed && (
                                                        <button
                                                            onClick={(e) => handleOpenReview(e, res)}
                                                            className="flex items-center gap-2 px-4 py-2 bg-brand-orange/10 text-brand-orange rounded-xl text-xs font-black uppercase tracking-tight hover:bg-brand-orange hover:text-white transition-all transform hover:scale-105"
                                                        >
                                                            <FiStar size={14} fill="currentColor" />
                                                            Dejar Reseña
                                                        </button>
                                                    )}
                                                    {res.is_reviewed && (
                                                        <span className="flex items-center gap-1 text-green-600 text-[10px] font-black uppercase tracking-widest bg-green-50 px-3 py-1.5 rounded-lg border border-green-100">
                                                            <FiStar size={10} fill="currentColor" /> Reseña Enviada
                                                        </span>
                                                    )}
                                                </div>
                                            </div>
                                            <div className="flex items-center gap-6 text-slate-500 text-sm mb-6">
                                                <div className="flex flex-col">
                                                    <span className="text-[10px] font-black text-slate-300 uppercase tracking-widest">Estadía</span>
                                                    <span className="font-bold text-brand-navy">{res.check_in} — {res.check_out}</span>
                                                </div>
                                            </div>
                                        </div>
                                        
                                        <div className="flex justify-between items-end border-t border-slate-50 pt-5">
                                            <div className="text-slate-300 text-[10px] font-black uppercase tracking-widest">
                                                ID RESERVA: <span className="text-slate-400">{res.code}</span>
                                            </div>
                                            <div className="text-2xl font-black text-brand-navy tracking-tighter">
                                                S/ {res.total.toFixed(2)}
                                            </div>
                                        </div>
                                    </div>

                                    {/* Flecha */}
                                    <div className="hidden lg:flex items-center justify-center pl-4 border-l border-slate-50">
                                        <div className="w-12 h-12 rounded-2xl bg-slate-50 flex items-center justify-center group-hover:bg-brand-orange group-hover:text-white transition-all duration-500 text-slate-300 shadow-sm">
                                            <FiChevronRight className="w-6 h-6" />
                                        </div>
                                    </div>
                                </Link>
                            </div>
                        ))}
                    </div>
                )}
            </div>

            <ReviewModal 
                isOpen={isReviewModalOpen}
                onClose={() => setIsReviewModalOpen(false)}
                reservation={selectedReservation}
            />
        </Layout>
    );
}

MyReservations.layout = (page) => <Layout>{page}</Layout>;
