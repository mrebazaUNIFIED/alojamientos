import React from "react";
import { usePage, router } from "@inertiajs/react";
import Layout from "../Layout";
import { Detalles } from "@/Components/hotels/Detalles";
import { ImagesHotels } from "@/Components/hotels/ImagesHotels";
import { ResumenComentarios } from "@/Components/hotels/ResumenComentarios";
import { Ubicacion } from "@/Components/hotels/Ubicacion";
import { Descripcion } from "@/Components/hotels/Descripcion";
import { ServiciosPopu } from "@/Components/hotels/ServiciosPopu";
import { Disponibilidad } from "@/Components/hotels/Disponibilidad";
import { Habitaciones } from "@/Components/hotels/Habitaciones";
import { Comentarios } from "@/Components/hotels/Comentarios";
import { Normas } from "@/Components/hotels/Normas";
import { BuscarSearchResults } from "@/Components/ui/BuscarSearchResults"; // ✅ Import correcto
import Breadcrumb from "@/Components/ui/Breadcrumb";
import useSearchStore from "@/stores/useSearchStore";

export default function HotelDetails() {
    const { property } = usePage().props;

    const { selectedCity, dateRange, guests, setErrors } = useSearchStore();

    const handleSearch = () => {
        const newErrors = {
            city: !selectedCity,
            dates: !dateRange[0]?.startDate || !dateRange[0]?.endDate,
        };

        setErrors(newErrors);

        if (newErrors.city || newErrors.dates) {
            return;
        }

        router.get(
            route("search.results"),
            {
                city: selectedCity, // ✅ ya es string, no .label
                startDate:
                    dateRange[0].startDate instanceof Date
                        ? dateRange[0].startDate.toISOString().split("T")[0]
                        : new Date(dateRange[0].startDate)
                              .toISOString()
                              .split("T")[0],
                endDate:
                    dateRange[0].endDate instanceof Date
                        ? dateRange[0].endDate.toISOString().split("T")[0]
                        : new Date(dateRange[0].endDate)
                              .toISOString()
                              .split("T")[0],
                guests: guests,
            },
            {
                preserveScroll: true,
            },
        );
    };

    return (
        <div className=" mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-8">
            <div className="bg-white">
                <div className="mx-auto px-4 py-4">
                    <BuscarSearchResults handleSearch={handleSearch} />
                </div>
            </div>

            <Breadcrumb
                items={[
                    { label: "Inicio", href: "/" },
                    { label: "Perú" },
                    { label: "Lima" },
                    { label: selectedCity || "" }, // ✅ ya es string
                    { label: property.name },
                ]}
            />

            <section className="bg-white p-3">
                <div>
                    <Detalles property={property} />
                </div>

                <div className="flex flex-col lg:flex-row items-stretch gap-6">
                    <div className="flex-1 w-full lg:w-auto min-w-0 lg:h-[550px]">
                        <ImagesHotels images={property?.images} />
                    </div>
                    <div className="w-full lg:w-80 flex flex-col gap-4 lg:h-[550px]">
                        <div className="flex-1">
                            <ResumenComentarios property={property} />
                        </div>
                        <div className="flex-1">
                            <Ubicacion property={property} />
                        </div>
                    </div>
                </div>

                <div>
                    <Descripcion property={property} />
                </div>

                <div>
                    <ServiciosPopu property={property} />
                </div>

                <div>
                    <Disponibilidad property={property} />
                    <div className="mt-6">
                        <Habitaciones property={property} />
                    </div>
                </div>

                <div>
                    <Comentarios property={property} />
                </div>

                <div>
                    <Normas property={property} />
                </div>
            </section>
        </div>
    );
}

HotelDetails.layout = (page) => <Layout>{page}</Layout>;
