import React, { useState } from 'react';
import { Pagination } from '@mui/material';

// Datos de ejemplo - reemplaza con tus datos reales
const hotelesData = [
    {
        id: 1,
        nombre: 'Casa Andina Standard Benavides',
        ubicacion: 'Miraflores',
        precio: 305,
        rating: 9.0,
        imagen: '/path-to-image.jpg'
    },
    {
        id: 2,
        nombre: 'Pullman Lima Miraflores',
        ubicacion: 'Miraflores',
        precio: 748.23,
        rating: 9.1,
        imagen: '/path-to-image.jpg'
    },
    {
        id: 3,
        nombre: 'SOUMA Hotel Vignette Collection by IHG',
        ubicacion: 'Miraflores',
        precio: 667.70,
        rating: 9.1,
        imagen: '/path-to-image.jpg'
    },
    {
        id: 4,
        nombre: 'Viajero Lima - Barranco Hostel',
        ubicacion: 'Barranco',
        precio: 96.03,
        rating: 9.0,
        imagen: '/path-to-image.jpg'
    },
    {
        id: 5,
        nombre: 'INNSIDE by Meliá Lima Miraflores',
        ubicacion: 'Miraflores',
        precio: 330.70,
        rating: 9.0,
        imagen: '/path-to-image.jpg'
    },
    {
        id: 6,
        nombre: 'Belma Boutique Bed and Breakfast',
        ubicacion: 'Miraflores',
        precio: 261.71,
        rating: 9.1,
        imagen: '/path-to-image.jpg'
    },
    // Agrega más hoteles hasta completar 20
];

export const Hoteles = () => {
    const [page, setPage] = useState(1);
    const [activeTab, setActiveTab] = useState('tonight');
    const itemsPerPage = 6;

    const handlePageChange = (event, value) => {
        setPage(value);
    };

    const paginatedHoteles = hotelesData.slice(
        (page - 1) * itemsPerPage,
        page * itemsPerPage
    );

    return (
        <div className="min-h-screen bg-gray-100 py-8">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Header */}
                <div className="mb-8">
                    <h1 className="text-3xl font-bold text-gray-900 mb-2">
                        Busca tu hotel ideal
                    </h1>
                    <p className="text-gray-600">
                        Encuentra un hotel a buen precio para esta noche o para tu próximo viaje
                    </p>
                </div>

             
                {/* Grid de Hoteles */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                    {paginatedHoteles.map((hotel) => (
                        <div
                            key={hotel.id}
                            className="bg-white rounded-lg shadow hover:shadow-lg transition-shadow cursor-pointer overflow-hidden"
                        >
                            <div className="flex flex-col sm:flex-row">
                                {/* Imagen */}
                                <div className="w-full sm:w-48 h-48 sm:h-auto flex-shrink-0">
                                    <img
                                        src={hotel.imagen}
                                        alt={hotel.nombre}
                                        className="w-full h-full object-cover"
                                    />
                                </div>

                                {/* Contenido */}
                                <div className="flex-1 p-4 flex flex-col justify-between">
                                    <div>
                                        <div className="flex justify-between items-start mb-2">
                                            <div>
                                                <h3 className="text-lg font-semibold text-gray-900 mb-1">
                                                    {hotel.nombre}
                                                </h3>
                                                <p className="text-sm text-gray-600">
                                                    {hotel.ubicacion}
                                                </p>
                                            </div>
                                            <div className="bg-blue-900 text-white px-3 py-1 rounded-lg text-sm font-bold flex-shrink-0 ml-2">
                                                {hotel.rating}
                                            </div>
                                        </div>
                                    </div>

                                    <div className="flex justify-end items-end mt-4">
                                        <div className="text-right">
                                            <p className="text-xs text-gray-600 mb-1">Desde</p>
                                            <p className="text-2xl font-bold text-gray-900">
                                                S/ {hotel.precio.toFixed(2)}
                                            </p>
                                            <p className="text-xs text-gray-600">Esta noche</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Paginación */}
                <div className="flex justify-center">
                    <Pagination
                        count={Math.ceil(hotelesData.length / itemsPerPage)}
                        page={page}
                        onChange={handlePageChange}
                        color="primary"
                        size="large"
                        showFirstButton
                        showLastButton
                    />
                </div>
            </div>
        </div>
    );
};