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
            <section id="search-section" className="relative w-full overflow-hidden min-h-[85vh] flex flex-col items-center justify-center font-display">

                {/* Background Layer: Immersive full-width image */}
                <div className="absolute inset-0 z-0">
                    <img
                        className="w-full h-full object-cover transition-transform duration-[3000ms] hover:scale-105"
                        src="https://images.unsplash.com/photo-1566665797739-1674de7a421a?auto=format&fit=crop&q=80&w=1920"
                        alt="Romantic Alojamiento - Kova-Go"
                    />
                    {/* Multi-layered Premium Overlays */}
                    <div className="absolute inset-0 bg-gradient-to-r from-brand-navy/80 via-brand-navy/40 to-transparent"></div>
                    <div className="absolute inset-0 bg-gradient-to-t from-brand-navy via-transparent to-black/30"></div>
                </div>

                {/* Content Container: Centered but allowing full-width impact */}
                <div className="relative z-10 w-full max-w-7xl mx-auto px-6 py-20 flex flex-col items-center lg:items-start text-center lg:text-left">

                    <div className="max-w-4xl animate-fade-in-up">
                        <div className="space-y-6">
                            <h1 className="text-white text-5xl md:text-7xl lg:text-8xl font-black leading-[1] tracking-tighter drop-shadow-2xl">
                                <span className="block mb-4 text-white drop-shadow-[0_0_20px_rgba(255,255,255,0.3)] bg-gradient-to-b from-white to-white/80 bg-clip-text text-transparent">
                                    SORPRENDE A TU PAREJA DESDE
                                </span>
                                <span className="bg-gradient-to-r from-brand-gold via-[#FFF1C1] to-brand-gold bg-clip-text text-transparent transform hover:brightness-110 transition-all duration-300">
                                    EL PRIMER MOMENTO
                                </span>
                            </h1>

                            <div className="h-2 w-24 bg-brand-orange rounded-full shadow-[0_0_20px_rgba(241,110,34,0.5)]"></div>

                            <p className="text-white/90 text-3xl lg:text-4xl font-medium max-w-2xl leading-relaxed drop-shadow-lg">
                                Reserva habitaciones por horas con <span className="text-brand-cyan font-bold">total privacidad</span>.
                                <br className="hidden md:block" />
                                Un espacio exclusivo para ustedes dos.
                            </p>
                        </div>

                        {/* Search Bar Wrapper: Integrated and Premium */}
                        <div className="mt-16 w-full max-w-5xl transform transition-all duration-500 hover:scale-[1.01]">
                            <div className="bg-white/10 backdrop-blur-xl p-2 rounded-[2.5rem] border border-white/20 shadow-[0_25px_80px_-15px_rgba(0,0,0,0.6)]">
                                <Buscar handleSearch={handleSearch} />
                            </div>
                        </div>
                    </div>
                </div>

                {/* Subtle Decorative Elements */}
                <div className="absolute top-20 right-[10%] w-64 h-64 bg-brand-gold/10 rounded-full blur-[100px] animate-pulse"></div>
                <div className="absolute bottom-20 left-[20%] w-96 h-96 bg-brand-cyan/10 rounded-full blur-[120px] animate-pulse delay-1000"></div>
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
