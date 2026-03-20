import React, { useState } from "react";
import { ExpandMore } from "@mui/icons-material";

export const Preguntas = () => {
    const [expandedIndex, setExpandedIndex] = useState(null);

    const faqs = [
        {
            question: "🕒 1. ¿Cómo hago una reserva en Kova-Go?",
            answer: "Busca hostales cerca de ti, selecciona la habitación que prefieras y reserva en segundos. No necesitas pagar online; el pago se realiza directamente en el hostal al llegar.",
        },
        {
            question: "🛏️ 2. ¿Puedo reservar una habitación por horas?",
            answer: "Sí. Kova-Go está diseñado para reservar habitaciones por horas, para que disfrutes privacidad y comodidad sin necesidad de largas estancias.",
        },
        {
            question: "💳 3. ¿Debo pagar al momento de reservar?",
            answer: "No. Tu reserva asegura que la habitación esté disponible, pero el pago se realiza en el hostal al momento de llegar.",
        },
        {
            question: "🔄 4. ¿Puedo cancelar mi reserva?",
            answer: "Sí. La mayoría de las reservas permiten cancelación gratuita. Verifica los detalles de cada hostal al momento de reservar.",
        },
        {
            question: "🔒 5. ¿Cómo sé que la habitación es real y segura?",
            answer: "Todas las habitaciones en Kova-Go tienen fotos reales y están verificadas para garantizar comodidad, limpieza y privacidad.",
        },
        {
            question: "⏰ 6. ¿Qué pasa si llego tarde a mi reserva?",
            answer: "Te recomendamos contactar al hostal para informar cualquier retraso y evitar que tu reserva sea cancelada.",
        },
        {
            question: "🎁 7. ¿Puedo reservar para sorprender a mi pareja sin que se entere?",
            answer: "¡Claro! Kova-Go es ideal para sorprender a tu pareja con una reserva rápida, privada y sin complicaciones.",
        },
        {
            question: "📍 8. ¿En qué zonas de Lima está disponible Kova-Go?",
            answer: "Actualmente operamos principalmente en los distritos de lima sur principalmente en Villa El Salvador y zonas cercanas, con planes de expandirnos a otras áreas de Lima pronto.",
        },
        {
            question: "📞 9. ¿Qué hago si tengo problemas con mi reserva?",
            answer: "Nuestro equipo de atención al cliente está disponible 24/7 para ayudarte con cualquier inconveniente o duda.",
        },
    ];

    const toggleAccordion = (index) => {
        setExpandedIndex(expandedIndex === index ? null : index);
    };

    return (
        <div className="w-full py-16 px-4 relative">
            <div className="max-w-7xl mx-auto">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-0">
                    {/* Título a la izquierda - Cubre toda la altura */}
                    <div className="lg:col-span-1">
                        <div className="bg-gradient-to-br from-brand-primary to-brand-border rounded-2xl lg:rounded-r-none shadow-xl p-8 border-4 border-brand-gold h-full flex flex-col justify-center">
                            <div className="flex-1 flex flex-col items-center justify-center">
                                <h2 className="text-2xl md:text-3xl font-bold text-brand-heading text-center leading-tight mb-4">
                                    Preguntas frecuentes sobre reservas en Kova-Go
                                </h2>
                                <div className="w-16 h-1 bg-brand-gold rounded-full"></div>
                            </div>

                        </div>
                    </div>

                    {/* Acordeón a la derecha */}
                    <div className="lg:col-span-2 space-y-4 lg:pl-8">
                        {faqs.map((faq, index) => (
                            <div
                                key={index}
                                className="bg-white rounded-xl shadow-md overflow-hidden transition-all duration-300 hover:shadow-xl border-2 border-gray-200 hover:border-brand-gold"
                            >
                                <button
                                    onClick={() => toggleAccordion(index)}
                                    className="w-full px-6 py-5 flex items-center justify-between text-left hover:bg-gradient-to-r hover:from-brand-softWhite hover:to-transparent transition-all duration-200"
                                >
                                    <span className="text-base md:text-lg font-bold text-brand-heading pr-4">
                                        {faq.question}
                                    </span>
                                    <div
                                        className={`bg-brand-gold/20 rounded-full p-1 transition-all duration-300 ${expandedIndex === index
                                            ? "bg-brand-gold"
                                            : ""
                                            }`}
                                    >
                                        <ExpandMore
                                            className={`transition-all duration-300 flex-shrink-0 ${expandedIndex === index
                                                ? "rotate-180 text-white"
                                                : "text-brand-primary"
                                                }`}
                                            sx={{ fontSize: 28 }}
                                        />
                                    </div>
                                </button>

                                <div
                                    className={`overflow-hidden transition-all duration-300 ease-in-out ${expandedIndex === index
                                        ? "max-h-96 opacity-100"
                                        : "max-h-0 opacity-0"
                                        }`}
                                >
                                    <div className="px-6 pb-6 pt-2">
                                        <div className="border-l-4 border-brand-gold pl-4 py-2 bg-brand-softWhite/50 rounded-r-lg">
                                            <p className="text-brand-darkText/80 text-sm md:text-base leading-relaxed">
                                                {faq.answer}
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};