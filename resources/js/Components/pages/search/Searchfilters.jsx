import React, { useState } from "react";


export default function SearchFilters({ onShowMap }) {
    const [filters, setFilters] = useState({
        rating: {
            fantastic: false,
            veryGood: false,
            good: false,
            pleasant: false
        },
        propertyType: {
            apartments: false,
            hotels: false,
            homes: false,
            hostels: false,
            bnb: false,
            lodges: false,
            cottages: false,
            camping: false,
            resorts: false,
            villas: false,
            loveHotels: false
        }
    });

    const handleFilterChange = (category, key) => {
        setFilters(prev => ({
            ...prev,
            [category]: {
                ...prev[category],
                [key]: !prev[category][key]
            }
        }));
    };

    const ratingOptions = [
        { key: 'fantastic', label: 'Fantástico: 9 o más', count: 580 },
        { key: 'veryGood', label: 'Muy bien: 8 o más', count: 1107 },
        { key: 'good', label: 'Bien: 7 o más', count: 1373 },
        { key: 'pleasant', label: 'Agradable: 6 o más', count: 1455 }
    ];

    const propertyTypes = [
        { key: 'apartments', label: 'Apartamentos', count: 1131 },
        { key: 'hotels', label: 'Hoteles', count: 330 },
        { key: 'homes', label: 'Habitaciones en casas particulares', count: 176 },
        { key: 'hostels', label: 'Hostales y pensiones', count: 83 },
        { key: 'bnb', label: 'Bed and breakfasts', count: 48 },
        { key: 'lodges', label: 'Albergues', count: 40 },
        { key: 'cottages', label: 'Casas y chalets', count: 14 },
        { key: 'camping', label: 'Campings', count: 7 },
        { key: 'resorts', label: 'Resorts', count: 2 },
        { key: 'villas', label: 'Villas', count: 2 },
        { key: 'loveHotels', label: 'Love hotels', count: 2 }
    ];

    return (
        <div className="bg-white rounded-lg border border-gray-200 sticky top-24">
            {/* Map View Button */}
            <div className="p-4 border-b">
                <button 
                    onClick={() => onShowMap && onShowMap()}
                    className="w-full flex items-center justify-center gap-2 bg-blue-600 text-white px-4 py-2.5 rounded font-medium hover:bg-blue-700 transition"
                >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                    Ver en el mapa
                </button>
            </div>

            <div className="p-4">
                <h3 className="font-bold text-lg mb-4">Filtrar por:</h3>

                {/* Rating Filter */}
                <div className="mb-6">
                    <h4 className="font-semibold text-gray-900 mb-3">Puntuación</h4>
                    <div className="space-y-2">
                        {ratingOptions.map(option => (
                            <label 
                                key={option.key}
                                className="flex items-center justify-between cursor-pointer hover:bg-gray-50 p-2 rounded"
                            >
                                <div className="flex items-center gap-2">
                                    <input
                                        type="checkbox"
                                        checked={filters.rating[option.key]}
                                        onChange={() => handleFilterChange('rating', option.key)}
                                        className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                                    />
                                    <span className="text-sm text-gray-700">{option.label}</span>
                                </div>
                                <span className="text-sm text-gray-500">{option.count}</span>
                            </label>
                        ))}
                    </div>
                </div>

                {/* Property Type Filter */}
                <div>
                    <h4 className="font-semibold text-gray-900 mb-3">Tipo de alojamiento</h4>
                    <div className="space-y-2 max-h-80 overflow-y-auto">
                        {propertyTypes.map(type => (
                            <label 
                                key={type.key}
                                className="flex items-center justify-between cursor-pointer hover:bg-gray-50 p-2 rounded"
                            >
                                <div className="flex items-center gap-2">
                                    <input
                                        type="checkbox"
                                        checked={filters.propertyType[type.key]}
                                        onChange={() => handleFilterChange('propertyType', type.key)}
                                        className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                                    />
                                    <span className="text-sm text-gray-700">{type.label}</span>
                                </div>
                                <span className="text-sm text-gray-500">{type.count}</span>
                            </label>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}