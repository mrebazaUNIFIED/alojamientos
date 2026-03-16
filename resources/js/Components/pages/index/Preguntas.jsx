import React, { useState } from "react";
import { ExpandMore } from "@mui/icons-material";

export const Preguntas = () => {
    const [expandedIndex, setExpandedIndex] = useState(null);

    const faqs = [
        {
            question: "¿Cómo puedo encontrar hoteles económicos en Kova-Go?",
            answer: "En nuestra plataforma, puedes encontrar hoteles económicos fácilmente: ingresa la fecha y hora de tu reserva, filtra por precio, tipo de habitación o valoraciones de otros huéspedes, compara las opciones y selecciona la que mejor se ajuste a tu presupuesto. Reserva directamente desde nuestra plataforma para asegurar tu privacidad y comodidad.",
        },
        {
            question: "¿Dónde puedo encontrar ofertas de hoteles en Kova-Go?",
            answer: "Usa nuestro buscador y selecciona la fecha y hora de tu reserva. Activa el filtro 'Ofertas' o 'Promociones especiales', compara las opciones y elige la que se ajuste a tu presupuesto. Reserva desde la plataforma para asegurar tu habitación de forma rápida y segura.",
        },
        {
            question: "¿Cuántos hoteles hay en Kova-Go?",
            answer: "Actualmente no existe un registro oficial del número exacto de hoteles en Kova-Go. En nuestra plataforma puedes ver todos los hostales y habitaciones disponibles y reservar por hora o por día según tus preferencias. Solo usa el buscador, ingresa la fecha y hora deseada y te mostraremos todas las opciones disponibles.",
        },
        {
            question: "¿Cómo puedo buscar un hotel en Kova-Go?",
            answer: "Ingresa la fecha y hora de tu reserva y escribe 'Kova-Go' en el buscador o selecciona la ubicación en el mapa. Filtra por precio, servicios o tipo de habitación, compara las opciones y elige la que más te guste. Reserva directamente desde nuestra web para asegurar tu privacidad y comodidad.",
        },
        {
            question: "¿Cómo puedo encontrar ofertas de última hora de hoteles económicos en Kova-Go?",
            answer: "Ingresa la fecha y hora de tu reserva y activa el filtro 'Ofertas de última hora'. Compara las opciones según precio, servicios y tipo de habitación. Reserva de inmediato para aprovechar la promoción y garantizar tu privacidad.",
        },
        {
            question: "¿Por qué son de fiar los comentarios sobre hoteles que hay en Kova-Go?",
            answer: "Los comentarios son fiables porque provienen de personas reales que han reservado y pasado tiempo en los hoteles. Solo se pueden dejar comentarios después de hacer una reserva confirmada, y todos pasan por un sistema de revisión que asegura que sean auténticos y útiles. De esta manera, puedes confiar en las opiniones para elegir el hotel adecuado para ti.",
        },
        {
            question: "¿Qué métodos de pago puedo usar en la plataforma?",
            answer: "Nuestra plataforma acepta diversos métodos de pago seguros, incluyendo tarjetas de crédito y débito (Visa, Mastercard), transferencias bancarias y pagos digitales compatibles con la plataforma (ej. PayPal o pagos locales). Todos los pagos se procesan de forma segura y encriptada para proteger tu información.",
        },
        {
            question: "¿Puedo cancelar o modificar una reserva?",
            answer: "Sí, dependiendo de las políticas del hotel. Revisa las condiciones de cancelación antes de reservar. Puedes cancelar o modificar tu reserva directamente desde tu cuenta en la plataforma. Algunas reservas de última hora pueden tener restricciones, por lo que es importante revisar los detalles antes de confirmar.",
        },
        {
            question: "¿Qué servicios suelen incluir los hoteles en Kova-Go?",
            answer: "Los servicios pueden variar según el hotel, pero generalmente incluyen habitación limpia y privada por horas, Wi-Fi gratuito, baño privado y opciones de pago seguro con check-in rápido. Algunos hoteles pueden ofrecer extras como estacionamiento, TV o minibar; revisa la descripción de cada hotel en nuestra plataforma.",
        },
        {
            question: "¿Mi información y privacidad están seguras en la plataforma?",
            answer: "Sí. Nos aseguramos de que todos los datos de usuario y reservas estén protegidos con encriptación segura, las transacciones sean confidenciales y seguras, y la información personal nunca se comparta con terceros sin tu consentimiento. De esta manera, puedes usar la plataforma con confianza y tranquilidad.",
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
                                    Preguntas frecuentes sobre hoteles en
                                    Kova-Go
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