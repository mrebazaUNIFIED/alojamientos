import React, { useState, useEffect } from "react";
import { usePage, router } from "@inertiajs/react";
import { Snackbar, Alert } from "@mui/material";
import Layout from "./Layout";
import SearchFilters from "@/Components/pages/search/Searchfilters";
import ResultsList from "@/Components/pages/search/Resultslist";
import { Buscar } from "@/Components/ui/Buscar";
import MapModal from "@/Components/map/MapModal";
import useSearchStore from "@/stores/useSearchStore";
import { Breadcrumb } from "@/Components/ui/Breadcrumb";
import { BuscarSearchResults } from "@/Components/ui/BuscarSearchResults";

// Eliminados datos mock - solo se usará data real de la base de datos

export default function SearchResults() {
    const pageProps = usePage().props;
    const filters = pageProps.filters || {};
    const results = pageProps.results || [];
    const districts = pageProps.districts || [];

    const [viewMode, setViewMode] = useState("list");
    const [mapOpen, setMapOpen] = useState(false);
    const [showSnackbar, setShowSnackbar] = useState(false);
    const [snackbarMessage, setSnackbarMessage] = useState("");

    // Obtener estado y acciones del store de Zustand
    const {
        selectedCity,
        guests,
        dateRange,
        setErrors,
        setDistricts,
        initializeFromFilters,
    } = useSearchStore();

    // Sincronizar el store con los filtros de la URL y los distritos de la base de datos
    useEffect(() => {
        if (districts.length > 0) {
            setDistricts(districts);
        }
        initializeFromFilters(filters);
    }, [filters.city, filters.startDate, filters.endDate, filters.guests, districts]);

    const handleSearch = () => {
        const newErrors = {
            city: !selectedCity,
            dates: !dateRange[0].startDate || !dateRange[0].endDate,
        };

        setErrors(newErrors);

        if (newErrors.city || newErrors.dates) {
            let message = "Por favor completa: ";
            const missing = [];
            if (newErrors.city) missing.push("destino");
            if (newErrors.dates) missing.push("fechas");
            message += missing.join(" y ");

            setSnackbarMessage(message);
            setShowSnackbar(true);
            return;
        }

        router.get(
            route("search.results"),
            {
                city: typeof selectedCity === 'string' ? selectedCity : selectedCity.label,
                startDate: dateRange[0].startDate.toISOString().split("T")[0],
                endDate: dateRange[0].endDate.toISOString().split("T")[0],
                guests: guests,
            },
            {
                preserveScroll: true,
            },
        );
    };

    return (
        <div className="min-h-screen bg-gray-50">
            {/* Componente de búsqueda */}
            <div className="bg-white">
                <div className=" mx-auto px-4 py-4">
                    <BuscarSearchResults handleSearch={handleSearch} />
                </div>
            </div>

            {/* Main Content */}
            <div className="max-w-7xl mx-auto px-4 py-6 space-y-5">
                <Breadcrumb
                    items={[
                        { label: "Inicio", href: "/" },
                        { label: "Perú" },
                        { label: "Lima" },
                        { label: typeof selectedCity === 'object' ? selectedCity?.label : selectedCity },
                        { label: "Resultados de la búsqueda" }, // último = sin href
                    ]}
                />
                <div className="flex gap-6">
                    {/* Sidebar - Filters */}
                    <aside className="w-80 flex-shrink-0">
                        <SearchFilters onShowMap={() => setMapOpen(true)} />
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

            {/* Modal del Mapa */}
            <MapModal
                open={mapOpen}
                onClose={() => setMapOpen(false)}
                hotels={results}
                filters={filters}
            />

            {/* Snackbar para mensajes de error */}
        </div>
    );
}

SearchResults.layout = (page) => <Layout>{page}</Layout>;
