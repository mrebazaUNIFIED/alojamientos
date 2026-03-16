import React, { useState, useEffect } from "react";

export const ResumenComentarios = ({ property }) => {
    const [currentSlide, setCurrentSlide] = useState(0);

    // Mapear reseñas reales
    const rawComentarios = property?.reviews?.length > 0 ? property.reviews.map(r => ({
        id: r.id,
        texto: r.comment || "",
        usuario: r.user_name || "Huésped",
        pais: "Perú",
        avatar: (r.user_name || "H")[0],
        bandera: "🇵🇪",
    })) : [
        {
            id: 1,
            texto: "Amo venir al BTH, siempre todo está impecable, la vibra super moderna y relajante. Ahora está el bar Rosa Mezcal en el primer piso y nos divertimos...",
            usuario: "Saori",
            pais: "Perú",
            avatar: "S",
            bandera: "🇵🇪",
        },
        {
            id: 2,
            texto: "Excelente ubicación, el personal muy amable y las instalaciones de primera. El desayuno buffet es increíble y la piscina en el último piso tiene una vista espectacular.",
            usuario: "Carlos",
            pais: "Colombia",
            avatar: "C",
            bandera: "🇨🇴",
        }
    ];

    const comentarios = rawComentarios;

    const nextSlide = () => {
        setCurrentSlide((prev) => (prev + 1) % comentarios.length);
    };

    const prevSlide = () => {
        setCurrentSlide(
            (prev) => (prev - 1 + comentarios.length) % comentarios.length,
        );
    };

    const goToSlide = (index) => {
        setCurrentSlide(index);
    };

    // Auto-play
    useEffect(() => {
        const interval = setInterval(() => {
            nextSlide();
        }, 5000);
        return () => clearInterval(interval);
    }, [currentSlide]);

    return (
        <div className="bg-white rounded-lg border border-gray-200 p-4 w-full h-full flex flex-col">
            {/* Header con puntuación */}
            <div className="flex items-center justify-between mb-3">
                <div>
                    <h3 className="text-sm font-medium text-gray-700">
                        {property.avg_rating >= 8 ? "Muy bien" : "Bien"}
                    </h3>
                    <p className="text-xs text-gray-500">{property.total_reviews} comentarios</p>
                </div>
                <div className="bg-brand-navy text-white font-bold text-lg px-3 py-1.5 rounded-lg">
                    {Number(property.avg_rating).toFixed(1).replace('.', ',')}
                </div>
            </div>

            {/* Separador */}
            <div className="border-t border-gray-200 my-3"></div>

            {/* Lo que más gustó */}
            <div className="flex-1 flex flex-col">
                <h4 className="text-sm font-semibold text-gray-800 mb-2">
                    Lo que más gustó a quienes se alojaron aquí
                </h4>

                {/* Carousel de comentarios */}
                <div className="relative flex-1 flex flex-col">
                    {/* Container del carousel */}
                    <div className="overflow-hidden flex-1">
                        <div
                            className="flex transition-transform duration-500 ease-out h-full"
                            style={{
                                transform: `translateX(-${currentSlide * 100}%)`,
                            }}
                        >
                            {comentarios.map((comentario) => (
                                <div key={comentario.id} className="min-w-full">
                                    <div className="bg-gray-50 rounded-lg p-3 h-full flex flex-col justify-between">
                                        <p className="text-xs text-gray-700 leading-relaxed mb-2 flex-1">
                                            "{comentario.texto}"
                                        </p>
                                        <div className="flex items-center gap-2">
                                            <div className="w-6 h-6 bg-gradient-to-br from-blue-400 to-blue-600 rounded-full flex items-center justify-center shadow-sm">
                                                <span className="text-xs font-bold text-white">
                                                    {comentario.avatar}
                                                </span>
                                            </div>
                                            <div className="flex items-center gap-1">
                                                <span className="text-xs font-medium text-gray-700">
                                                    {comentario.usuario}
                                                </span>
                                                <span className="text-sm">
                                                    {comentario.bandera}
                                                </span>
                                                <span className="text-xs text-gray-500">
                                                    {comentario.pais}
                                                </span>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Botones de navegación con Tailwind puro */}
                    <button
                        onClick={prevSlide}
                        className="absolute left-0 top-1/2 -translate-y-1/2 -ml-3 bg-white hover:bg-gray-50 rounded-full p-1.5 shadow-md transition-all duration-200 hover:shadow-lg z-10"
                        aria-label="Comentario anterior"
                    >
                        <svg
                            className="w-4 h-4 text-gray-700"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M15 19l-7-7 7-7"
                            />
                        </svg>
                    </button>

                    <button
                        onClick={nextSlide}
                        className="absolute right-0 top-1/2 -translate-y-1/2 -mr-3 bg-white hover:bg-gray-50 rounded-full p-1.5 shadow-md transition-all duration-200 hover:shadow-lg z-10"
                        aria-label="Siguiente comentario"
                    >
                        <svg
                            className="w-4 h-4 text-gray-700"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M9 5l7 7-7 7"
                            />
                        </svg>
                    </button>

                    {/* Indicadores (dots) */}
                    <div className="flex justify-center gap-1.5 mt-3">
                        {comentarios.map((_, index) => (
                            <button
                                key={index}
                                onClick={() => goToSlide(index)}
                                className={`h-2 rounded-full transition-all duration-300 ${
                                    currentSlide === index
                                        ? "w-6 bg-blue-600"
                                        : "w-2 bg-gray-300 hover:bg-gray-400"
                                }`}
                                aria-label={`Ir al comentario ${index + 1}`}
                            />
                        ))}
                    </div>
                </div>

                {/* Botón ver más comentarios */}
                <button className="text-blue-600 hover:text-blue-700 text-xs font-medium flex items-center gap-1 mt-3 transition-colors">
                    Ver más comentarios
                    <svg
                        className="w-4 h-4"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                    >
                        <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M9 5l7 7-7 7"
                        />
                    </svg>
                </button>
            </div>
        </div>
    );
};
