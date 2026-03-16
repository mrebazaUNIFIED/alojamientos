import React, { useState, useEffect, useCallback } from "react";
import { router, usePage } from "@inertiajs/react";
import { Slider, Rating, Box, Typography, Button } from "@mui/material";
import debounce from "lodash/debounce";

export default function SearchFilters({ onShowMap }) {
    const { filters: urlFilters } = usePage().props;

    const [priceRange, setPriceRange] = useState([
        parseInt(urlFilters.minPrice) || 0,
        parseInt(urlFilters.maxPrice) || 1000,
    ]);
    const [minRating, setMinRating] = useState(urlFilters.minRating || 0);

    // Actualizar URL con los nuevos filtros
    const updateFilters = useCallback(
        debounce((newPriceRange, newRating) => {
            const params = {
                ...urlFilters,
                minPrice: newPriceRange[0],
                maxPrice: newPriceRange[1],
                minRating: newRating > 0 ? newRating : undefined,
            };

            // Eliminar undefined para que no aparezcan en la URL
            Object.keys(params).forEach(key => params[key] === undefined && delete params[key]);

            router.get(route("search.results"), params, {
                preserveState: true,
                preserveScroll: true,
                replace: true,
            });
        }, 500),
        [urlFilters]
    );

    const handlePriceChange = (event, newValue) => {
        setPriceRange(newValue);
        updateFilters(newValue, minRating);
    };

    const handleRatingChange = (event, newValue) => {
        setMinRating(newValue);
        updateFilters(priceRange, newValue);
    };

    const clearFilters = () => {
        setPriceRange([0, 1000]);
        setMinRating(0);
        
        const params = { ...urlFilters };
        delete params.minPrice;
        delete params.maxPrice;
        delete params.minRating;

        router.get(route("search.results"), params, {
            preserveState: true,
            preserveScroll: true,
        });
    };

    return (
        <div className="sticky top-24 space-y-4">
            {/* Map View Button */}
            <div className="relative h-48 overflow-hidden rounded-xl shadow-lg group cursor-pointer" onClick={onShowMap}>
                <div className="absolute inset-0">
                    <iframe
                        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15606.345778935445!2d-77.03663!3d-12.0463731!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x9105c8b5d35662c7%3A0x14206cb9cc452e4a!2sLima%2C%20Per%C3%BA!5e0!3m2!1ses!2spe!4v1234567890"
                        width="100%"
                        height="100%"
                        style={{ border: 0 }}
                        allowFullScreen=""
                        loading="lazy"
                        className="grayscale-[30%] brightness-95 group-hover:scale-110 transition-transform duration-500"
                    />
                </div>
                <div className="absolute inset-0 bg-brand-navy/20 group-hover:bg-brand-navy/10 transition-colors" />
                <div className="absolute inset-0 flex items-center justify-center">
                    <button className="bg-brand-navy text-white px-5 py-2.5 rounded-full text-sm font-bold shadow-xl hover:bg-brand-orange hover:scale-105 transition-all">
                        Ver en el Mapa
                    </button>
                </div>
            </div>

            {/* Filtros */}
            <div className="p-6 bg-white rounded-2xl shadow-xl border border-gray-100">
                <div className="flex items-center justify-between mb-6">
                    <h3 className="font-black text-brand-navy uppercase tracking-wider text-sm">Filtros</h3>
                    {(urlFilters.minPrice || urlFilters.maxPrice || urlFilters.minRating) && (
                        <button 
                            onClick={clearFilters}
                            className="text-xs font-bold text-brand-orange hover:underline"
                        >
                            Limpiar
                        </button>
                    )}
                </div>

                {/* Price Filter */}
                <div className="mb-8">
                    <Typography className="font-bold text-brand-navy mb-4" variant="subtitle2">
                        Rango de Precio (S/)
                    </Typography>
                    <Box px={1}>
                        <Slider
                            value={priceRange}
                            onChange={handlePriceChange}
                            valueLabelDisplay="auto"
                            min={0}
                            max={2000}
                            step={50}
                            sx={{
                                color: '#F16E22',
                                '& .MuiSlider-thumb': {
                                    backgroundColor: '#fff',
                                    border: '2px solid currentColor',
                                },
                            }}
                        />
                    </Box>
                    <div className="flex justify-between mt-2">
                        <span className="text-xs font-bold text-brand-body/60">S/ {priceRange[0]}</span>
                        <span className="text-xs font-bold text-brand-body/60">S/ {priceRange[1]}+</span>
                    </div>
                </div>

                {/* Rating Filter */}
                <div>
                    <Typography className="font-bold text-brand-navy mb-4" variant="subtitle2">
                        Puntuación mínima
                    </Typography>
                    <div className="flex flex-col gap-3">
                        <Box display="flex" alignItems="center" gap={1}>
                            <span className="text-sm font-black bg-brand-navy text-white px-2 py-1 rounded-lg">
                                {minRating > 0 ? parseFloat(minRating).toFixed(1) : '0.0'}
                            </span>
                            <span className="text-xs font-bold text-brand-navy">o más</span>
                        </Box>
                        
                        <div className="grid grid-cols-2 gap-2 mt-2">
                            {[
                                { val: 9, label: '9+ Fantástico' },
                                { val: 8, label: '8+ Muy bien' },
                                { val: 7, label: '7+ Bien' },
                                { val: 0, label: 'Cualquiera' }
                            ].map((score) => (
                                <button
                                    key={score.val}
                                    onClick={() => handleRatingChange(null, score.val)}
                                    className={`text-left px-3 py-2.5 rounded-xl text-[10px] font-black uppercase tracking-tight transition-all border ${
                                        minRating == score.val 
                                        ? 'bg-brand-orange text-white border-brand-orange shadow-md' 
                                        : 'bg-brand-surface text-brand-navy border-transparent hover:border-brand-orange/30'
                                    }`}
                                >
                                    {score.label}
                                </button>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
