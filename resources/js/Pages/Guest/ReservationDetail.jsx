import React from "react";
import Layout from "@/Pages/Layout";
import { Head, Link } from "@inertiajs/react";
import { FiArrowLeft, FiCalendar, FiMapPin, FiSmartphone, FiMail, FiCheckCircle } from "react-icons/fi";

export default function ReservationDetail({ reservation }) {
    return (
        <Layout>
            <Head title={`Reserva ${reservation.code}`} />

            <div className="max-w-4xl mx-auto px-4 py-12">
                <Link 
                    href={route('guest.reservations')}
                    className="inline-flex items-center gap-2 text-sm font-bold text-brand-body/60 hover:text-brand-orange transition-colors mb-8 group"
                >
                    <FiArrowLeft className="group-hover:-translate-x-1 transition-transform" />
                    Volver a mis reservas
                </Link>

                <div className="bg-white rounded-[40px] shadow-2xl shadow-brand-navy/5 border border-brand-border overflow-hidden">
                    {/* Header con Estado */}
                    {/* Header con Estado (TICKET STYLE) */}
                    <div className="bg-brand-navy p-8 sm:p-12 text-white relative overflow-hidden">
                        <div className="relative z-10 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
                            <div>
                                <div className="flex items-center gap-3 mb-4">
                                    <div className="bg-brand-cyan/20 p-2 rounded-xl border border-brand-cyan/30">
                                        <FiCheckCircle className="text-brand-cyan w-6 h-6" />
                                    </div>
                                    <span className="text-[10px] font-black uppercase tracking-[0.3em] text-brand-cyan/80">
                                        Comprobante de Reserva
                                    </span>
                                </div>
                                <h1 className="text-4xl font-black mb-2">{reservation.property.name}</h1>
                                <p className="text-white/60 font-medium flex items-center gap-2 text-sm">
                                    <FiMapPin className="text-brand-cyan" />
                                    {reservation.property.address}, {reservation.property.district}
                                </p>
                                
                                <div className="mt-8 bg-brand-cyan text-brand-navy px-4 py-2 rounded-lg inline-block font-black text-xs uppercase tracking-widest animate-pulse">
                                    Muestra este código al llegar
                                </div>
                            </div>
                            
                            <div className="flex flex-col gap-4 items-center">
                                <div className="bg-white/10 backdrop-blur-md border border-white/20 p-6 rounded-3xl text-center min-w-[200px] relative">
                                    {/* SVG Decorativo tipo Ticket */}
                                    <div className="absolute -left-3 top-1/2 -translate-y-1/2 w-6 h-6 bg-brand-navy rounded-full" />
                                    <div className="absolute -right-3 top-1/2 -translate-y-1/2 w-6 h-6 bg-brand-navy rounded-full" />
                                    
                                    <p className="text-[10px] font-bold uppercase tracking-widest text-white/50 mb-1">Carga al llegar</p>
                                    <p className="text-3xl font-black text-brand-cyan tracking-wider font-mono">{reservation.code}</p>
                                </div>

                                {reservation.status === 'confirmed' && (
                                    <button
                                        onClick={() => {
                                            if(confirm("¿Ya estás en el alojamiento? Esto confirmará tu llegada.")) {
                                                router.post(route('guest.reservations.arrived', reservation.id));
                                            }
                                        }}
                                        className="w-full py-4 bg-brand-orange text-white font-black text-sm uppercase tracking-widest rounded-2xl shadow-xl shadow-brand-orange/20 hover:scale-105 transition-transform"
                                    >
                                        ¡YA LLEGUÉ!
                                    </button>
                                )}
                            </div>
                        </div>

                        {/* Círculos decorativos */}
                        <div className="absolute -bottom-24 -right-24 w-64 h-64 bg-brand-cyan/10 rounded-full blur-3xl" />
                        <div className="absolute -top-12 -left-12 w-48 h-48 bg-brand-orange/10 rounded-full blur-3xl" />
                    </div>

                    <div className="p-8 sm:p-12 grid grid-cols-1 md:grid-cols-3 gap-12">
                        {/* Columna Izquierda: Detalles e Info */}
                        <div className="md:col-span-2 space-y-10">
                            {/* Fechas */}
                            <div className="grid grid-cols-2 gap-4 bg-brand-surface rounded-[32px] p-8 border border-brand-border relative overflow-hidden">
                                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-px h-12 bg-brand-border hidden sm:block" />
                                <div>
                                    <p className="text-[10px] font-black tracking-widest text-brand-body/40 mb-3 uppercase">Check-In</p>
                                    <p className="text-xl font-black text-brand-navy">{reservation.check_in}</p>
                                    <p className="text-xs text-brand-body/60 mt-1 font-medium">Desde las 14:00</p>
                                </div>
                                <div className="pl-6 sm:pl-10">
                                    <p className="text-[10px] font-black tracking-widest text-brand-body/40 mb-3 uppercase">Check-Out</p>
                                    <p className="text-xl font-black text-brand-navy">{reservation.check_out}</p>
                                    <p className="text-xs text-brand-body/60 mt-1 font-medium">Hasta las 11:00</p>
                                </div>
                            </div>

                            {/* Habitación y Huéspedes */}
                            <div>
                                <h3 className="text-lg font-bold text-brand-navy mb-6 flex items-center gap-3">
                                    <span className="w-1.5 h-6 bg-brand-orange rounded-full" />
                                    Detalles de Estadía
                                </h3>
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                                    <div className="p-6 rounded-3xl bg-white border border-brand-border shadow-sm">
                                        <p className="text-[10px] font-bold text-brand-body/40 uppercase mb-2">Huéspedes</p>
                                        <p className="text-md font-bold text-brand-navy flex items-center gap-2">
                                            {reservation.adults} Adultos {reservation.children > 0 && `+ ${reservation.children} Niños`}
                                        </p>
                                    </div>
                                    <div className="p-6 rounded-3xl bg-white border border-brand-border shadow-sm">
                                        <p className="text-[10px] font-bold text-brand-body/40 uppercase mb-2">Tipo de Habitación</p>
                                        <p className="text-md font-bold text-brand-navy">{reservation.room.type}</p>
                                    </div>
                                    {reservation.special_requests && (
                                        <div className="col-span-full p-6 rounded-3xl bg-yellow-50 border border-yellow-100 italic text-brand-navy/70 text-sm">
                                            "{reservation.special_requests}"
                                        </div>
                                    )}
                                </div>
                            </div>

                            {/* Contacto del Hotel */}
                            <div>
                                <h3 className="text-lg font-bold text-brand-navy mb-6 flex items-center gap-3">
                                    <span className="w-1.5 h-6 bg-brand-cyan rounded-full" />
                                    Contacto del Alojamiento
                                </h3>
                                <div className="flex flex-wrap gap-4">
                                    <a href={`tel:${reservation.property.phone}`} className="flex items-center gap-3 px-6 py-4 rounded-2xl bg-brand-surface border border-brand-border hover:border-brand-cyan transition-all font-bold text-brand-navy group">
                                        <FiSmartphone className="text-brand-cyan w-5 h-5 group-hover:scale-110 transition-transform" />
                                        {reservation.property.phone}
                                    </a>
                                    <a href={`mailto:${reservation.property.email}`} className="flex items-center gap-3 px-6 py-4 rounded-2xl bg-brand-surface border border-brand-border hover:border-brand-cyan transition-all font-bold text-brand-navy group">
                                        <FiMail className="text-brand-cyan w-5 h-5 group-hover:scale-110 transition-transform" />
                                        {reservation.property.email}
                                    </a>
                                </div>
                            </div>
                        </div>

                        {/* Columna Derecha:Resumen de Pago */}
                        <div className="bg-brand-surface rounded-[40px] p-8 border border-brand-border self-start">
                            <h3 className="text-xl font-black text-brand-navy mb-8">Resumen de Pago</h3>
                            <div className="space-y-4 mb-8">
                                <div className="flex justify-between items-center text-brand-body/60 font-medium">
                                    <span>{reservation.nights} noches</span>
                                    <span>S/ {reservation.total.toFixed(2)}</span>
                                </div>
                                <div className="flex justify-between items-center text-brand-body/60 font-medium">
                                    <span>Impuestos y tasas</span>
                                    <span className="text-brand-cyan">Incluidos</span>
                                </div>
                                <div className="border-t border-dashed border-brand-border pt-4 flex justify-between items-center mt-6">
                                    <span className="font-bold text-brand-navy text-lg">Total Pagado</span>
                                    <span className="font-black text-2xl text-brand-navy text-right">
                                        S/ {reservation.total.toFixed(2)}
                                    </span>
                                </div>
                            </div>
                            
                            <div className="bg-green-500/10 border border-green-500/20 p-4 rounded-2xl flex items-center gap-3">
                                <div className="w-8 h-8 rounded-full bg-green-500 flex items-center justify-center shrink-0">
                                    <FiCheckCircle className="text-white w-4 h-4" />
                                </div>
                                <p className="text-xs font-bold text-green-700 leading-tight">
                                    Tu pago ha sido procesado y confirmado con éxito.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </Layout>
    );
}
