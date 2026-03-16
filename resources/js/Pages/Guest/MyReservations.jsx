import React from "react";
import Layout from "@/Pages/Layout";
import { Head, Link } from "@inertiajs/react";
import { FiCalendar, FiMapPin, FiChevronRight, FiInbox } from "react-icons/fi";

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
    return (
        <Layout>
            <Head title="Mis Reservas" />
            
            <div className="max-w-5xl mx-auto px-4 py-12 min-h-[60vh]">
                <div className="mb-10">
                    <h1 className="text-4xl font-extrabold text-brand-navy mb-2">Mis Reservas</h1>
                    <p className="text-brand-body/60 font-medium">Gestiona tus estadías y revisa tus próximos viajes.</p>
                </div>

                {reservations.length === 0 ? (
                    <div className="bg-white rounded-3xl p-16 text-center shadow-sm border border-brand-border flex flex-col items-center">
                        <div className="w-20 h-20 bg-brand-surface rounded-full flex items-center justify-center mb-6">
                            <FiInbox className="text-brand-cyan w-10 h-10" />
                        </div>
                        <h2 className="text-2xl font-bold text-brand-navy mb-3">Aún no tienes reservas</h2>
                        <p className="text-brand-body/60 mb-8 max-w-sm mx-auto">
                            Explora nuestras propiedades y encuentra el lugar ideal para tu próximo viaje.
                        </p>
                        <Link 
                            href="/" 
                            className="bg-brand-orange text-white px-8 py-4 rounded-2xl font-bold hover:bg-orange-600 transition-all shadow-lg shadow-brand-orange/20"
                        >
                            Explorar Alojamientos
                        </Link>
                    </div>
                ) : (
                    <div className="space-y-6">
                        {reservations.map((res) => (
                            <Link 
                                key={res.id}
                                href={route('guest.reservations.show', res.code)}
                                className="group bg-white rounded-3xl border border-brand-border p-4 sm:p-6 flex flex-col sm:flex-row gap-6 hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
                            >
                                {/* Imagen */}
                                <div className="w-full sm:w-48 h-32 rounded-2xl overflow-hidden shrink-0">
                                    <img 
                                        src={res.property_image || "/assets/placeholders/hotel-placeholder.webp"} 
                                        alt={res.property_name}
                                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                                    />
                                </div>

                                {/* Contenido */}
                                <div className="flex-1 flex flex-col justify-between py-1">
                                    <div>
                                        <div className="flex justify-between items-start mb-2">
                                            <h3 className="text-xl font-bold text-brand-navy group-hover:text-brand-orange transition-colors">
                                                {res.property_name}
                                            </h3>
                                            <StatusBadge status={res.status} />
                                        </div>
                                        <div className="flex items-center gap-4 text-brand-body/60 text-sm mb-4">
                                            <span className="flex items-center gap-1.5 font-medium">
                                                <FiCalendar className="text-brand-cyan" />
                                                {res.check_in} — {res.check_out}
                                            </span>
                                            <span className="flex items-center gap-1.5 font-medium">
                                                <FiMapPin className="text-brand-cyan" />
                                                {res.room_type}
                                            </span>
                                        </div>
                                    </div>
                                    
                                    <div className="flex justify-between items-end border-t border-brand-border pt-4">
                                        <div className="text-brand-body/40 text-[10px] font-bold uppercase tracking-widest">
                                            Código: <span className="text-brand-navy">{res.code}</span>
                                        </div>
                                        <div className="text-lg font-black text-brand-navy">
                                            S/ {res.total.toFixed(2)}
                                        </div>
                                    </div>
                                </div>

                                {/* Flecha */}
                                <div className="hidden sm:flex items-center justify-center pr-2">
                                    <div className="w-10 h-10 rounded-full bg-brand-surface flex items-center justify-center group-hover:bg-brand-orange group-hover:text-white transition-all text-brand-navy">
                                        <FiChevronRight className="w-5 h-5" />
                                    </div>
                                </div>
                            </Link>
                        ))}
                    </div>
                )}
            </div>
        </Layout>
    );
}
