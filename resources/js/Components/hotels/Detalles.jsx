import React from "react";
import { FaStar, FaHeart, FaShareAlt, FaMapMarkerAlt } from "react-icons/fa";
import { Button } from "@mui/material";
import { router } from "@inertiajs/react";
import useCheckoutStore from "@/stores/useCheckoutStore";
import useSearchStore from "@/stores/useSearchStore";

export const Detalles = ({ property }) => {
    const setCheckoutData = useCheckoutStore((state) => state.setCheckoutData);
    const { dateRange, guests } = useSearchStore();

    const handleReservaRapida = () => {
        if (!property?.roomTypes || property.roomTypes.length === 0) {
            alert("No hay habitaciones disponibles en este momento.");
            return;
        }

        // Seleccionar la habitación más barata por defecto
        const cheapestRoom = [...property.roomTypes].sort((a, b) => a.base_price - b.base_price)[0];

        setCheckoutData({
            property: {
                id: property.id,
                name: property.name,
                location: property.location,
                address: property.address,
                latitude: property.latitude,
                longitude: property.longitude,
                image: property.images?.[0] || null,
            },
            room: cheapestRoom,
            checkIn: dateRange[0].startDate,
            checkOut: dateRange[0].endDate,
            guests: guests,
        });

        router.get(route('checkout.index'));
    };

    return (
        <div className="w-full flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
            {/* LEFT */}
            <div className="flex-1 space-y-2">
                {/* Estrellas */}
                <div className="flex items-center gap-1 text-yellow-500">
                    {[...Array(5)].map((_, i) => (
                        <FaStar key={i} />
                    ))}
                </div>

                {/* Título */}
                <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">
                    {property?.name || "Cargando..."}
                </h1>

                {/* Ubicación */}
                <div className="flex items-center flex-wrap gap-2 text-sm text-gray-600">
                    <FaMapMarkerAlt className="text-blue-600" />
                    <span>
                        {property?.address}, {property?.location}
                    </span>
                    {property?.rating && (
                        <a href="#" className="text-blue-600 font-medium hover:underline">
                            Puntuación: {property.rating}/10
                        </a>
                    )}
                </div>
            </div>

            {/* RIGHT */}
            <div className="flex items-center gap-4">
                <Button
                    onClick={handleReservaRapida}
                    variant="contained"
                    sx={{
                        backgroundColor: "#1B365D",
                        textTransform: "none",
                        borderRadius: "8px",
                        padding: "10px 20px",
                        fontWeight: 600,
                        "&:hover": {
                            backgroundColor: "#1B365F",
                        },
                    }}
                >
                    Reserva ahora
                </Button>
            </div>
        </div>
    );
};
