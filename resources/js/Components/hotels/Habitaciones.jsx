import React, { useState } from "react";
import {
    FaUser,
    FaUsers,
    FaBed,
    FaInfoCircle,
    FaChevronRight,
} from "react-icons/fa";
import { MdKingBed, MdSingleBed } from "react-icons/md";
import useCheckoutStore from "@/stores/useCheckoutStore";
import useSearchStore from "@/stores/useSearchStore";
import { router } from "@inertiajs/react";

const habitaciones = [
    {
        nombre: "Habitación Doble Executive",
        camas: "1 cama doble extragrande",
        tipoCama: "king",
        capacidad: "2+1",
    },
    {
        nombre: "Torre Loft",
        camas: "1 cama doble extragrande",
        tipoCama: "king",
        capacidad: "2+1",
    },
    {
        nombre: "Loft Business",
        camas: "1 cama doble extragrande",
        tipoCama: "king",
        capacidad: "2+1",
    },
    {
        nombre: "Habitación Doble Superior",
        camas: "1 cama doble extragrande",
        tipoCama: "king",
        capacidad: "2+1",
    },
    {
        nombre: "Habitación Clásica",
        camas: "1 cama doble grande",
        tipoCama: "double",
        capacidad: "2",
    },
    {
        nombre: "Habitación Doble - 2 camas",
        camas: "2 camas individuales",
        tipoCama: "twin",
        capacidad: "2+1",
    },
];

const CapacidadIconos = ({ capacidad }) => {
    if (capacidad === "2") {
        return (
            <div className="flex items-center gap-1 text-gray-700">
                <FaUsers className="text-xl" />
                <FaUsers className="text-xl" />
            </div>
        );
    }
    return (
        <div className="flex items-center gap-1 text-gray-700">
            <FaUsers className="text-xl" />
            <FaUsers className="text-xl" />
            <span className="text-gray-500 text-sm font-semibold">+</span>
            <FaUser className="text-base" />
            <FaInfoCircle className="text-gray-400 text-sm ml-1" />
        </div>
    );
};

const BedIcon = ({ tipo }) => {
    if (tipo === "twin") {
        return (
            <span className="flex gap-0.5 text-gray-600">
                <MdSingleBed className="text-lg" />
                <MdSingleBed className="text-lg" />
            </span>
        );
    }
    return <MdKingBed className="text-lg text-gray-600" />;
};

export const Habitaciones = ({ property }) => {
    const [hoveredRow, setHoveredRow] = useState(null);
    const setCheckoutData = useCheckoutStore((state) => state.setCheckoutData);
    const { dateRange, guests } = useSearchStore();

    const handleReservar = (hab) => {
        // Enviar la selección al checkout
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
            room: hab,
            checkIn: dateRange[0].startDate,
            checkOut: dateRange[0].endDate,
            guests: guests,
        });

        // Redirigir al checkout
        router.get(route('checkout.index'));
    };

    return (
        <div className="w-full font-sans">
            <div className="overflow-x-auto rounded shadow-sm border border-gray-200">
                <table className="w-full border-collapse bg-white text-sm">
                    <thead>
                        <tr style={{ backgroundColor: "#1a73b5" }}>
                            <th className="text-left text-white font-semibold px-4 py-3 w-7/12">
                                Tipo de habitación
                            </th>
                            <th className="text-left text-white font-semibold px-4 py-3 w-3/12">
                                Número de personas
                            </th>
                            <th className="w-2/12"></th>
                        </tr>
                    </thead>
                    <tbody>
                        {property?.roomTypes?.map((hab, index) => (
                            <tr
                                key={hab.id || index}
                                onMouseEnter={() => setHoveredRow(index)}
                                onMouseLeave={() => setHoveredRow(null)}
                                className="border-b border-gray-200 transition-colors duration-150"
                                style={{
                                    backgroundColor:
                                        hoveredRow === index
                                            ? "#f0f7ff"
                                            : index % 2 === 0
                                              ? "#fff"
                                              : "#fafafa",
                                }}
                            >
                                {/* Nombre y cama */}
                                <td className="px-4 py-3">
                                    <div className="flex items-start gap-1">
                                        <FaChevronRight className="text-orange-500 mt-0.5 text-xs flex-shrink-0" />
                                        <div>
                                            <p
                                                className="text-blue-600 font-semibold leading-snug"
                                                style={{ color: "#1a73b5" }}
                                            >
                                                {hab.name}
                                            </p>
                                            <div className="flex items-center gap-1 text-gray-500 text-xs mt-0.5">
                                                Precio Base: S/{hab.base_price.toFixed(2)} / noche
                                                <BedIcon tipo="double" />
                                            </div>
                                            {hab.description && (
                                                <p className="text-gray-400 text-xs mt-1">{hab.description}</p>
                                            )}
                                        </div>
                                    </div>
                                </td>

                                {/* Capacidad */}
                                <td className="px-4 py-3">
                                    <span className="font-semibold text-gray-700 mr-2">{hab.max_occupancy}</span>
                                    <CapacidadIconos
                                        capacidad={hab.max_occupancy?.toString()}
                                    />
                                </td>

                                {/* Botón */}
                                <td className="px-4 py-3 flex justify-end">
                                    <button
                                        onClick={() => handleReservar(hab)}
                                        className="text-white font-semibold text-sm px-6 py-2 rounded transition-opacity duration-150 hover:opacity-90 whitespace-nowrap"
                                        style={{ backgroundColor: "#1a73b5" }}
                                    >
                                        Reservar
                                    </button>
                                </td>
                            </tr>
                        ))}
                        {(!property?.roomTypes || property.roomTypes.length === 0) && (
                            <tr>
                                <td colSpan="3" className="px-4 py-8 text-center text-gray-500">
                                    No hay habitaciones disponibles
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default Habitaciones;
