import React, { useState } from "react";

// Intenta importar Link de Inertia, si no está disponible usa un link normal
let Link;
try {
    Link = require("@inertiajs/react").Link;
} catch {
    // Fallback: componente Link simple para demo
    Link = ({ href, children, className }) => (
        <a href={href} className={className}>{children}</a>
    );
}

// Componente de tarjeta compacta para vista de mapa
function HotelCardCompact({ hotel }) {
    const getRatingBadge = (score) => {
        if (!score) return { text: 'Sin calificación', color: 'bg-gray-500' };
        if (score >= 9) return { text: 'Fantástico', color: 'bg-blue-900' };
        if (score >= 8) return { text: 'Muy bien', color: 'bg-blue-700' };
        if (score >= 7) return { text: 'Bien', color: 'bg-blue-600' };
        return { text: 'Agradable', color: 'bg-blue-500' };
    };

    const renderStars = (rating) => {
        if (!rating || rating === 0) return null;
        const stars = [];
        const fullStars = Math.floor(rating);

        for (let i = 0; i < fullStars; i++) {
            stars.push(
                <svg key={i} className="w-3 h-3 fill-current text-yellow-500" viewBox="0 0 24 24">
                    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                </svg>
            );
        }
        return stars;
    };

    const ratingBadge = getRatingBadge(hotel.rating);

    return (
        <div className="bg-white rounded-lg border border-gray-200 hover:shadow-md transition-shadow overflow-hidden mb-3">
            <div className="flex">
                {/* Imagen */}
                <div className="relative w-32 h-28 flex-shrink-0">
                    <img
                        src={hotel.image || 'https://via.placeholder.com/150x120?text=Hotel'}
                        alt={hotel.name || 'Alojamiento'}
                        className="w-full h-full object-cover"
                    />
                    <button className="absolute top-2 right-2 p-1.5 bg-white rounded-full shadow hover:bg-gray-50">
                        <svg className="w-4 h-4 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                        </svg>
                    </button>
                </div>

                {/* Content */}
                <div className="flex-1 p-3 flex flex-col justify-between min-w-0">
                    <div>
                        {/* Title and Stars */}
                        <Link
                            href={`/property/${hotel.id}`}
                            className="text-sm font-semibold text-blue-600 hover:underline block truncate"
                        >
                            {hotel.name || 'Sin nombre'}
                        </Link>

                        {hotel.stars > 0 && (
                            <div className="flex items-center gap-0.5 mt-1">
                                {renderStars(hotel.stars)}
                            </div>
                        )}

                        {/* Location */}
                        {hotel.location && (
                            <p className="text-xs text-gray-600 mt-1 truncate">
                                {hotel.location}
                            </p>
                        )}
                    </div>

                    {/* Rating and Price */}
                    <div className="flex items-center justify-between mt-2">
                        {hotel.rating && (
                            <div className="flex items-center gap-1">
                                <span className={`${ratingBadge.color} text-white text-xs font-bold px-1.5 py-0.5 rounded`}>
                                    {hotel.rating.toFixed(1)}
                                </span>
                                <span className="text-xs text-gray-600 truncate">
                                    {ratingBadge.text}
                                </span>
                            </div>
                        )}

                        <div className="text-right">
                            {hotel.originalPrice && (
                                <div className="text-xs text-gray-500 line-through">
                                    ${hotel.originalPrice}
                                </div>
                            )}
                            <div className="text-sm font-bold text-gray-900">
                                ${hotel.price || 0}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default function ResultsList({ results = [], viewMode, filters }) {
    const [sortBy, setSortBy] = useState('featured');

    // Función para renderizar estrellas
    const renderStars = (rating) => {
        if (!rating || rating === 0) return null;

        const stars = [];
        const fullStars = Math.floor(rating);

        for (let i = 0; i < fullStars; i++) {
            stars.push(
                <svg key={i} className="w-4 h-4 fill-current text-yellow-500" viewBox="0 0 24 24">
                    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                </svg>
            );
        }
        return stars;
    };

    // Función para obtener badge de rating
    const getRatingBadge = (score) => {
        if (!score) return { text: 'Sin calificación', color: 'bg-gray-500' };
        if (score >= 9) return { text: 'Fantástico', color: 'bg-blue-900' };
        if (score >= 8) return { text: 'Muy bien', color: 'bg-blue-700' };
        if (score >= 7) return { text: 'Bien', color: 'bg-blue-600' };
        return { text: 'Agradable', color: 'bg-blue-500' };
    };

    return (
        <div>
            {/* Si es vista compacta (para mapa), no mostrar sort y usar cards compactas */}
            {viewMode === 'compact' ? (
                <div className="space-y-0">
                    {results.length === 0 ? (
                        <div className="bg-white rounded-lg border border-gray-200 p-8 text-center">
                            <p className="text-gray-600">No se encontraron resultados</p>
                        </div>
                    ) : (
                        results.map((hotel) => (
                            <HotelCardCompact key={hotel.id} hotel={hotel} />
                        ))
                    )}
                </div>
            ) : (
                <>
                    {/* Sort Dropdown */}
                    <div className="mb-4 flex items-center justify-between">
                        <div className="flex items-center gap-2">
                            <svg className="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 4h13M3 8h9m-9 4h6m4 0l4-4m0 0l4 4m-4-4v12" />
                            </svg>
                            <select
                                value={sortBy}
                                onChange={(e) => setSortBy(e.target.value)}
                                className="border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                            >
                                <option value="featured">Ordenar por: Nuestros destacados</option>
                                <option value="price-low">Precio: de menor a mayor</option>
                                <option value="price-high">Precio: de mayor a menor</option>
                                <option value="rating">Mejor puntuación</option>
                                <option value="distance">Distancia del centro</option>
                            </select>
                        </div>
                    </div>

                    {/* Results */}
                    <div className="space-y-4">
                        {results.length === 0 ? (
                            <div className="bg-white rounded-lg border border-gray-200 p-8 text-center">
                                <p className="text-gray-600">No se encontraron resultados</p>
                            </div>
                        ) : (
                            results.map((property) => {
                                const ratingBadge = getRatingBadge(property.rating);

                                return (
                                    <div
                                        key={property.id}
                                        className="bg-white rounded-lg border border-gray-200 hover:shadow-lg transition-shadow overflow-hidden"
                                    >
                                        <div className="flex">
                                            {/* Image */}
                                            <div className="relative w-80 h-64 flex-shrink-0">
                                                <img
                                                    src={property.image || 'https://via.placeholder.com/400x300?text=No+Image'}
                                                    alt={property.name || 'Alojamiento'}
                                                    className="w-full h-full object-cover"
                                                />
                                                <button className="absolute top-3 right-3 p-2 bg-white rounded-full shadow hover:bg-gray-50">
                                                    <svg className="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                                                    </svg>
                                                </button>
                                            </div>

                                            {/* Content */}
                                            <div className="flex-1 p-5 flex flex-col justify-between">
                                                <div>
                                                    {/* Title and Stars */}
                                                    <div className="flex items-start justify-between mb-2">
                                                        <div className="flex-1">
                                                            <Link
                                                                href={`/hotel/${property.slug}`}
                                                                className="text-xl font-semibold text-blue-600 hover:underline"
                                                            >
                                                                {property.name || 'Sin nombre'}
                                                            </Link>
                                                            {property.stars > 0 && (
                                                                <div className="flex items-center gap-1 mt-1">
                                                                    {renderStars(property.stars)}
                                                                    {property.stars === 5 && (
                                                                        <span className="ml-2 bg-yellow-400 text-yellow-900 text-xs px-2 py-0.5 rounded font-semibold">
                                                                            ⭐
                                                                        </span>
                                                                    )}
                                                                </div>
                                                            )}
                                                        </div>
                                                    </div>

                                                    {/* Location */}
                                                    <div className="flex items-start gap-2 mb-3">
                                                        {property.location && (
                                                            <Link
                                                                href="#"
                                                                className="text-sm text-blue-600 hover:underline"
                                                            >
                                                                {property.location}
                                                            </Link>
                                                        )}
                                                        <button className="text-sm text-blue-600 hover:underline">
                                                            Mostrar en el mapa
                                                        </button>
                                                        {property.distanceFromCenter && (
                                                            <span className="text-sm text-gray-600">
                                                                a {property.distanceFromCenter} km del centro
                                                            </span>
                                                        )}
                                                    </div>

                                                    {/* Description */}
                                                    {property.description && (
                                                        <p className="text-sm text-gray-700 leading-relaxed">
                                                            {property.description}
                                                        </p>
                                                    )}
                                                </div>
                                            </div>

                                            {/* Rating and Price */}
                                            <div className="w-64 p-5 flex flex-col items-end justify-between border-l">
                                                {property.rating && (
                                                    <div className="text-right">
                                                        <div className="flex items-center justify-end gap-2 mb-1">
                                                            <div>
                                                                <div className="text-sm font-semibold text-gray-900">
                                                                    {ratingBadge.text}
                                                                </div>
                                                                <div className="text-xs text-gray-600">
                                                                    {(property.reviewCount || 0).toLocaleString()} comentarios
                                                                </div>
                                                            </div>
                                                            <div className={`${ratingBadge.color} text-white text-lg font-bold px-3 py-2 rounded-lg rounded-bl-none`}>
                                                                {property.rating.toFixed(1)}
                                                            </div>
                                                        </div>
                                                    </div>
                                                )}

                                                <div className="text-right">
                                                    {property.originalPrice && (
                                                        <div className="text-sm text-gray-500 line-through">
                                                            ${property.originalPrice}
                                                        </div>
                                                    )}
                                                    <div className="text-2xl font-bold text-gray-900 mb-1">
                                                        ${property.price || 0}
                                                    </div>
                                                    <div className="text-xs text-gray-600 mb-3">
                                                        por noche (incluye impuestos)
                                                    </div>
                                                    <Link
                                                        href={`/property/${property.id}`}
                                                        className="block w-full bg-blue-600 text-white text-center px-6 py-3 rounded font-semibold hover:bg-blue-700 transition"
                                                    >
                                                        Mostrar precios
                                                    </Link>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                );
                            })
                        )}
                    </div>

                    {/* Pagination */}
                    {results.length > 0 && viewMode !== 'compact' && (
                        <div className="mt-8 flex items-center justify-center gap-2">
                            <button className="px-4 py-2 border rounded hover:bg-gray-50 disabled:opacity-50" disabled>
                                Anterior
                            </button>
                            <button className="px-4 py-2 bg-blue-600 text-white rounded">1</button>
                            <button className="px-4 py-2 border rounded hover:bg-gray-50">2</button>
                            <button className="px-4 py-2 border rounded hover:bg-gray-50">3</button>
                            <span className="px-2">...</span>
                            <button className="px-4 py-2 border rounded hover:bg-gray-50">10</button>
                            <button className="px-4 py-2 border rounded hover:bg-gray-50">
                                Siguiente
                            </button>
                        </div>
                    )}
                </>
            )}
        </div>
    );
}