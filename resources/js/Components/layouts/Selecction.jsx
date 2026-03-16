import React, { useState, useEffect } from "react";
import { Snackbar, Alert } from "@mui/material";
import { router, usePage } from "@inertiajs/react";
import { Buscar } from "@/Components/ui/Buscar";
import useSearchStore from "@/stores/useSearchStore";

export const Selecction = () => {
    const { filters = {} } = usePage().props;

    const [showSnackbar, setShowSnackbar] = useState(false);
    const [snackbarMessage, setSnackbarMessage] = useState("");

    const {
        selectedCity,
        guests,
        dateRange,
        setErrors,
        setDistricts,
        initializeFromFilters,
    } = useSearchStore();

    const { districts = [] } = usePage().props;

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
            { preserveScroll: true },
        );
    };

    return (
        <>
            <section id="search-section" className="relative px-6 lg:px-20 pt-10 pb-20">
                <div className="max-w-7xl mx-auto">
                    <div className="relative  rounded-3xl overflow-hidden min-h-[600px] flex flex-col items-center justify-center p-8 text-center bg-primary/5 shadow-2xl">
                        {/* Hero Image */}
                        <div className="absolute inset-0 z-0">
                            <img
                                className="w-full h-full object-cover brightness-50"
                                src="/assets/banner/lima.jpg"
                                alt="Alojamiento en Perú - Kova-Go"
                            />
                        </div>

                        {/* Content */}
                        <div className="relative z-10 w-full space-y-6 animate-fade-in">
                            <span className="inline-block px-4 py-1.5 rounded-full bg-white/20 backdrop-blur-sm text-white text-xs font-bold uppercase tracking-widest border border-white/30">
                                Kova-Go
                            </span>

                            <h1 className="text-white text-5xl lg:text-7xl font-black leading-tight tracking-tighter">
                                Encuentra tu
                                <br />
                                <span className="text-brand-goldLight">
                                    alojamiento ideal
                                </span>
                            </h1>

                            <p className="text-white text-lg lg:text-2xl  max-w-xl mx-auto font-bold">
                                Hoteles económicos, estancias de lujo y
                                experiencias únicas en todo el Perú.
                            </p>

                            {/* Glassmorphism Search Bar wrapper */}
                            <div className="mt-12 w-full max-w-5xl mx-auto">
                                <Buscar handleSearch={handleSearch} />
                            </div>
                        </div>

                        {/* Geometric Decorations */}
                        <div className="absolute -bottom-20 -right-20 w-64 h-64 bg-primary/20 rounded-full blur-3xl"></div>
                    </div>
                </div>
            </section>

            <Snackbar
                open={showSnackbar}
                autoHideDuration={4000}
                onClose={() => setShowSnackbar(false)}
                anchorOrigin={{ vertical: "top", horizontal: "center" }}
            >
                <Alert
                    onClose={() => setShowSnackbar(false)}
                    severity="warning"
                    variant="filled"
                    sx={{ width: "100%" }}
                >
                    {snackbarMessage}
                </Alert>
            </Snackbar>
        </>
    );
};
