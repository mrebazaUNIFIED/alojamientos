import React, { useState } from 'react';
import { Dialog, Transition } from '@headlessui/react';
import { Fragment } from 'react';
import { Star, X, MessageSquare, ShieldCheck, Sparkles, MapPin, Headphones, CreditCard, Box } from 'lucide-react';
import { useForm } from '@inertiajs/react';
import useToastStore from '@/stores/useToastStore';

const RatingStars = ({ label, value, onChange, icon: Icon }) => {
    return (
        <div className="flex flex-col gap-2">
            <div className="flex items-center gap-2 mb-1">
                <div className="p-1.5 bg-slate-50 rounded-lg text-slate-400">
                    <Icon size={14} />
                </div>
                <span className="text-[11px] font-black text-slate-400 uppercase tracking-widest">{label}</span>
            </div>
            <div className="flex gap-1.5">
                {[1, 2, 3, 4, 5].map((star) => (
                    <button
                        key={star}
                        type="button"
                        onClick={() => onChange(star)}
                        className={`transition-all duration-300 transform hover:scale-125 ${
                            star <= value ? 'text-brand-orange drop-shadow-[0_0_8px_rgba(241,110,34,0.3)]' : 'text-slate-200 hover:text-slate-300'
                        }`}
                    >
                        <Star size={24} fill={star <= value ? 'currentColor' : 'none'} strokeWidth={star <= value ? 0 : 2} />
                    </button>
                ))}
            </div>
        </div>
    );
};

export default function ReviewModal({ isOpen, onClose, reservation }) {
    const { addToast } = useToastStore();
    const { data, setData, post, processing, reset, errors } = useForm({
        reservation_id: reservation?.id || '',
        rating: 5,
        rating_cleanliness: 5,
        rating_location: 5,
        rating_service: 5,
        rating_value: 5,
        rating_amenities: 5,
        title: '',
        body: '',
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        post(route('guest.reviews.store'), {
            onSuccess: () => {
                addToast('¡Reseña enviada!', 'Tu comentario ha sido publicado exitosamente.', 'success');
                reset();
                onClose();
            },
            onError: () => {
                addToast('Error', 'Hubo un problema al enviar tu reseña. Por favor revisa los campos.', 'error');
            }
        });
    };

    if (!reservation) return null;

    return (
        <Transition show={isOpen} as={Fragment}>
            <Dialog as="div" className="relative z-[9999]" onClose={onClose}>
                <Transition.Child
                    as={Fragment}
                    enter="ease-out duration-300"
                    enterFrom="opacity-0"
                    enterTo="opacity-100"
                    leave="ease-in duration-200"
                    leaveFrom="opacity-100"
                    leaveTo="opacity-0"
                >
                    <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-md" />
                </Transition.Child>

                <div className="fixed inset-0 overflow-y-auto">
                    <div className="flex min-h-full items-center justify-center p-4">
                        <Transition.Child
                            as={Fragment}
                            enter="ease-out duration-500"
                            enterFrom="opacity-0 scale-95 translate-y-20"
                            enterTo="opacity-100 scale-100 translate-y-0"
                            leave="ease-in duration-300"
                            leaveFrom="opacity-100 scale-100"
                            leaveTo="opacity-0 scale-95"
                        >
                            <Dialog.Panel className="w-full max-w-2xl transform overflow-hidden rounded-[40px] bg-white p-10 shadow-2xl transition-all relative">
                                {/* Header */}
                                <div className="flex justify-between items-start mb-10">
                                    <div className="flex items-center gap-4">
                                        <div className="w-14 h-14 bg-brand-orange/10 rounded-2xl flex items-center justify-center text-brand-orange">
                                            <Sparkles size={28} />
                                        </div>
                                        <div>
                                            <Dialog.Title as="h3" className="text-3xl font-black text-slate-900 tracking-tighter leading-none">
                                                Califica tu estadía
                                            </Dialog.Title>
                                            <p className="text-slate-400 font-medium text-sm mt-1">
                                                En <span className="text-brand-navy font-bold">{reservation.property_name}</span>
                                            </p>
                                        </div>
                                    </div>
                                    <button 
                                        onClick={onClose}
                                        className="p-3 bg-slate-50 rounded-2xl text-slate-400 hover:bg-slate-100 hover:text-slate-600 transition-all"
                                    >
                                        <X size={20} />
                                    </button>
                                </div>

                                <form onSubmit={handleSubmit} className="space-y-8">
                                    {/* Main Rating */}
                                    <div className="bg-slate-50 p-6 rounded-[32px] border border-slate-100 flex flex-col items-center">
                                        <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-4">Calificación General</p>
                                        <div className="flex gap-3">
                                            {[1, 2, 3, 4, 5].map((star) => (
                                                <button
                                                    key={star}
                                                    type="button"
                                                    onClick={() => setData('rating', star)}
                                                    className={`p-1 transition-all duration-300 ${
                                                        star <= data.rating ? 'text-brand-gold scale-125' : 'text-slate-200'
                                                    }`}
                                                >
                                                    <Star size={44} fill={star <= data.rating ? 'currentColor' : 'none'} strokeWidth={1} />
                                                </button>
                                            ))}
                                        </div>
                                    </div>

                                    {/* Specific Ratings */}
                                    <div className="grid grid-cols-2 md:grid-cols-3 gap-8 px-2">
                                        <RatingStars 
                                            label="Limpieza" 
                                            value={data.rating_cleanliness} 
                                            onChange={(val) => setData('rating_cleanliness', val)}
                                            icon={Sparkles}
                                        />
                                        <RatingStars 
                                            label="Ubicación" 
                                            value={data.rating_location} 
                                            onChange={(val) => setData('rating_location', val)}
                                            icon={MapPin}
                                        />
                                        <RatingStars 
                                            label="Servicio" 
                                            value={data.rating_service} 
                                            onChange={(val) => setData('rating_service', val)}
                                            icon={Headphones}
                                        />
                                        <RatingStars 
                                            label="Relación Calidad/Precio" 
                                            value={data.rating_value} 
                                            onChange={(val) => setData('rating_value', val)}
                                            icon={CreditCard}
                                        />
                                        <RatingStars 
                                            label="Comodidades" 
                                            value={data.rating_amenities} 
                                            onChange={(val) => setData('rating_amenities', val)}
                                            icon={Box}
                                        />
                                    </div>

                                    {/* Comments */}
                                    <div className="space-y-4">
                                        <div className="relative">
                                            <input 
                                                type="text"
                                                placeholder="Título de tu reseña (ej: ¡Excelente experiencia!)"
                                                className="w-full px-6 py-4 bg-slate-50 border-none rounded-2xl focus:ring-2 focus:ring-brand-orange/20 font-bold text-slate-900 placeholder:text-slate-300"
                                                value={data.title}
                                                onChange={e => setData('title', e.target.value)}
                                            />
                                            {errors.title && <p className="text-red-500 text-xs mt-1 px-4">{errors.title}</p>}
                                        </div>
                                        <div className="relative">
                                            <textarea 
                                                rows="4"
                                                placeholder="Cuéntanos más sobre tu estadía. ¿Qué te gustó más? ¿Qué podríamos mejorar?"
                                                className="w-full px-6 py-4 bg-slate-50 border-none rounded-3xl focus:ring-2 focus:ring-brand-orange/20 font-medium text-slate-700 placeholder:text-slate-300 resize-none"
                                                value={data.body}
                                                onChange={e => setData('body', e.target.value)}
                                            />
                                            {errors.body && <p className="text-red-500 text-xs mt-1 px-4">{errors.body}</p>}
                                        </div>
                                    </div>

                                    <button
                                        type="submit"
                                        disabled={processing}
                                        className="w-full py-5 bg-brand-navy text-white rounded-[24px] font-black text-lg uppercase tracking-tight hover:bg-slate-900 transition-all shadow-xl shadow-brand-navy/20 disabled:opacity-50 flex items-center justify-center gap-3"
                                    >
                                        {processing ? (
                                            <div className="w-6 h-6 border-4 border-white/20 border-t-white rounded-full animate-spin" />
                                        ) : (
                                            <>
                                                <ShieldCheck size={24} />
                                                PUBLICAR MI RESEÑA
                                            </>
                                        )}
                                    </button>
                                </form>
                            </Dialog.Panel>
                        </Transition.Child>
                    </div>
                </div>
            </Dialog>
        </Transition>
    );
}
