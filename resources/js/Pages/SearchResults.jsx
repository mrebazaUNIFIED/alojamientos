import React, { useState } from "react";
import { usePage } from "@inertiajs/react";
import Layout from './Layout';
import SearchFilters from "@/Components/pages/search/Searchfilters";
import ResultsList from "@/Components/pages/search/Resultslist";
import { Selecction } from "@/Components/layouts/Selecction";

// Mock data temporal mientras no hay backend
const mockFilters = {
    city: "Lima",
    startDate: "15 feb 2026",
    endDate: "22 feb 2026",
    guests: 2
};

const mockResults = [
    {
        id: 1,
        name: "BTH Hotel - Boutique Concept",
        stars: 4,
        location: "San Borja, Lima",
        distanceFromCenter: 6.1,
        description: "El BTH Hotel ofrece alojamiento moderno y elegante en San Borja. Todas las habitaciones incluyen cama grande o extragrande, Smart TV de 55 pulgadas y ducha de hidromasaje.",
        image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800",
        rating: 8.4,
        reviewCount: 904,
        price: 180,
        originalPrice: 220
    },
    {
        id: 2,
        name: "Casa Lima",
        stars: 3,
        location: "Centro histórico de Lima, Lima",
        distanceFromCenter: 0.35,
        description: "Casa Lima, que cuenta con terraza y wifi gratis, se encuentra en el centro de Lima, cerca de Museo de la Santa Inquisición, Palacio de Gobierno del Perú y Plaza San Martín.",
        image: "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=800",
        rating: 8.0,
        reviewCount: 1505,
        price: 95
    },
    {
        id: 3,
        name: "Hotel Boulevard",
        stars: 4,
        location: "Miraflores, Lima (Costa Verde)",
        distanceFromCenter: 8.2,
        description: "El Hotel Boulevard está situado en el exclusivo distrito de Miraflores, a solo 100 metros del malecón y ofrece vistas panorámicas al océano Pacífico. Cuenta con piscina al aire libre y spa.",
        image: "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=800",
        rating: 8.5,
        reviewCount: 2420,
        price: 245,
        originalPrice: 290
    },
    {
        id: 4,
        name: "Lima Central Hotel",
        stars: 3,
        location: "Centro de Lima, Lima",
        distanceFromCenter: 0.8,
        description: "Ubicado en pleno centro histórico de Lima, este hotel ofrece habitaciones cómodas con wifi gratis. A poca distancia de la Plaza de Armas y la Catedral de Lima.",
        image: "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=800",
        rating: 7.8,
        reviewCount: 658,
        price: 75
    },
    {
        id: 5,
        name: "Costa del Sol Wyndham Lima",
        stars: 5,
        location: "San Isidro, Lima",
        distanceFromCenter: 5.5,
        description: "Este lujoso hotel 5 estrellas se encuentra en el distrito financiero de San Isidro. Cuenta con spa completo, piscina climatizada y restaurante gourmet.",
        image: "https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=800",
        rating: 9.1,
        reviewCount: 3245,
        price: 320,
        originalPrice: 380
    },
    {
        id: 6,
        name: "Apartamentos Barranco Vista",
        stars: 0,
        location: "Barranco, Lima",
        distanceFromCenter: 7.8,
        description: "Apartamentos modernos en el bohemio distrito de Barranco. Incluye cocina completa, sala de estar y balcón con vista al mar. Cerca de galerías de arte y vida nocturna.",
        image: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800",
        rating: 8.7,
        reviewCount: 412,
        price: 135,
        originalPrice: 160
    }
];

export default function SearchResults() {
    // Intenta usar los datos del backend, si no existen usa los mock data
    const pageProps = usePage().props;
    const filters = pageProps.filters || mockFilters;
    const results = pageProps.results?.length > 0 ? pageProps.results : mockResults;

    const [viewMode, setViewMode] = useState('list'); // 'list' or 'table'

    return (
        <div className="min-h-screen bg-gray-50">
            {/* Header */}
            <div className="bg-white border-b sticky top-0 z-10">
                <div className="max-w-7xl mx-auto px-4 py-4">
                    <div className="flex items-center justify-between">
                        <div>
                            <h1 className="text-2xl font-bold text-gray-900">
                                {filters.city}: se han encontrado {results.length} coincidencias exactas
                            </h1>
                            <p className="text-gray-600 mt-1">
                                {filters.startDate} — {filters.endDate} · {filters.guests} huéspedes
                            </p>
                        </div>
                       
                    </div>
                </div>
            </div>

            {/* Main Content */}
            <div className="max-w-7xl mx-auto px-4 py-6">
                <div className="flex gap-6">
                    {/* Sidebar - Filters */}
                    <aside className="w-80 flex-shrink-0">
                        <SearchFilters />
                    </aside>

                    {/* Results */}
                    <main className="flex-1">
                        <ResultsList
                            results={results}
                            viewMode={viewMode}
                            filters={filters}
                        />
                    </main>
                </div>
            </div>
        </div>
    );
}

SearchResults.layout = (page) => <Layout>{page}</Layout>;