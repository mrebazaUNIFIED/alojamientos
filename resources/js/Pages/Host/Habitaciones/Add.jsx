import DashboardLayout from "@/Pages/DashboardLayout";
import React, { useState, useRef, useEffect } from "react";
import { useForm, Head } from "@inertiajs/react";

const TIPOS_CAMA = [
    { value: "1_king", label: "1 Cama King" },
    { value: "1_queen", label: "1 Cama Queen" },
    { value: "2_twin", label: "2 Camas Twin" },
    { value: "1_double", label: "1 Cama Doble" },
    { value: "custom", label: "Distribución personalizada" },
];

export default function AddRooms({
    property,
    categories = [],
    amenities = [],
}) {
    const { data, setData, post, processing, errors } = useForm({
        property_id: property?.id || "",
        name: "",
        description: "",
        room_category_id: "",
        max_occupancy: 2,
        size_sqm: "",
        base_price: "",
        weekend_price: "",
        bed_type: "1_queen",
        total_units: 1,
        amenity_ids: [],
        room_numbers: [""],
    });

    // Resize room_numbers when total_units changes
    const handleTotalUnitsChange = (value) => {
        const count = Math.max(1, parseInt(value) || 1);
        setData((prev) => {
            const current = prev.room_numbers ?? [];
            const updated =
                count > current.length
                    ? [...current, ...Array(count - current.length).fill("")]
                    : current.slice(0, count);
            return { ...prev, total_units: count, room_numbers: updated };
        });
    };

    const handleRoomNumberChange = (index, value) => {
        const updated = [...data.room_numbers];
        updated[index] = value;
        setData("room_numbers", updated);
    };

    const toggleAmenity = (id) => {
        setData(
            "amenity_ids",
            data.amenity_ids.includes(id)
                ? data.amenity_ids.filter((a) => a !== id)
                : [...data.amenity_ids, id],
        );
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        post(route("host.rooms.store"));
    };

    return (
        <div className="bg-slate-50 min-h-screen">
            <Head title={`Añadir Habitaciones - ${property.name}`} />

            <main className="flex flex-1 justify-center py-8">
                <div className="flex flex-col max-w-[960px] flex-1 px-4 md:px-10">
                    <div className="flex flex-wrap justify-between gap-3 pb-6 border-b border-slate-200">
                        <div className="flex min-w-72 flex-col gap-1">
                            <h1 className="text-slate-900 text-4xl font-black leading-tight tracking-tight">
                                Registrar habitaciones
                            </h1>
                            <p className="text-slate-500 text-base font-normal">
                                Agrega las unidades para{" "}
                                <strong>{property.name}</strong>.
                            </p>
                        </div>
                    </div>

                    <form
                        onSubmit={handleSubmit}
                        className="flex flex-col gap-8 py-8"
                    >
                        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
                            <h2 className="text-slate-900 text-xl font-bold mb-6 flex items-center gap-2">
                                <span className="bg-blue-600 text-white w-7 h-7 flex items-center justify-center rounded-full text-sm">
                                    1
                                </span>
                                Detalles de la habitación
                            </h2>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                {/* Nombre */}
                                <div className="flex flex-col gap-2">
                                    <label className="text-slate-700 text-sm font-semibold">
                                        Nombre
                                    </label>
                                    <input
                                        type="text"
                                        value={data.name}
                                        onChange={(e) =>
                                            setData("name", e.target.value)
                                        }
                                        placeholder="Ej: Suite Deluxe con balcón"
                                        className={`w-full rounded-lg border-slate-300 focus:ring-blue-500 h-12 px-4 ${errors.name ? "border-red-500" : ""}`}
                                    />
                                    {errors.name && (
                                        <p className="text-red-500 text-xs">
                                            {errors.name}
                                        </p>
                                    )}
                                </div>

                                {/* Categoría */}
                                <div className="flex flex-col gap-2">
                                    <label className="text-slate-700 text-sm font-semibold">
                                        Categoría
                                    </label>
                                    <select
                                        value={data.room_category_id}
                                        onChange={(e) =>
                                            setData(
                                                "room_category_id",
                                                e.target.value,
                                            )
                                        }
                                        className="w-full rounded-lg border-slate-300 h-12 px-4"
                                    >
                                        <option value="">
                                            Selecciona categoría...
                                        </option>
                                        {categories.map((c) => (
                                            <option key={c.id} value={c.id}>
                                                {c.name}
                                            </option>
                                        ))}
                                    </select>
                                    {errors.room_category_id && (
                                        <p className="text-red-500 text-xs">
                                            {errors.room_category_id}
                                        </p>
                                    )}
                                </div>

                                {/* Capacidad */}
                                <div className="flex flex-col gap-2">
                                    <label className="text-slate-700 text-sm font-semibold">
                                        Capacidad Máxima
                                    </label>
                                    <div className="relative">
                                        <input
                                            type="number"
                                            value={data.max_occupancy}
                                            onChange={(e) =>
                                                setData(
                                                    "max_occupancy",
                                                    e.target.value,
                                                )
                                            }
                                            className="w-full rounded-lg border-slate-300 h-12 px-4"
                                        />
                                        <span className="absolute right-4 top-3 text-slate-400 material-symbols-outlined">
                                            group
                                        </span>
                                    </div>
                                    {errors.max_occupancy && (
                                        <p className="text-red-500 text-xs">
                                            {errors.max_occupancy}
                                        </p>
                                    )}
                                </div>

                                {/* Tipo de cama */}
                                <div className="flex flex-col gap-2">
                                    <label className="text-slate-700 text-sm font-semibold">
                                        Configuración de camas
                                    </label>
                                    <select
                                        value={data.bed_type}
                                        onChange={(e) =>
                                            setData("bed_type", e.target.value)
                                        }
                                        className="w-full rounded-lg border-slate-300 h-12 px-4"
                                    >
                                        {TIPOS_CAMA.map((b) => (
                                            <option
                                                key={b.value}
                                                value={b.value}
                                            >
                                                {b.label}
                                            </option>
                                        ))}
                                    </select>
                                </div>

                                {/* Precio Base */}
                                <div className="flex flex-col gap-2">
                                    <label className="text-slate-700 text-sm font-semibold">
                                        Precio Base (S/.)
                                    </label>
                                    <div className="relative">
                                        <span className="absolute left-4 top-3 text-slate-500">
                                            S/.
                                        </span>
                                        <input
                                            type="number"
                                            step="0.01"
                                            value={data.base_price}
                                            onChange={(e) =>
                                                setData(
                                                    "base_price",
                                                    e.target.value,
                                                )
                                            }
                                            className="w-full rounded-lg border-slate-300 h-12 pl-12 pr-4"
                                            placeholder="0.00"
                                        />
                                    </div>
                                    {errors.base_price && (
                                        <p className="text-red-500 text-xs">
                                            {errors.base_price}
                                        </p>
                                    )}
                                </div>

                                {/* Unidades */}
                                <div className="flex flex-col gap-2">
                                    <label className="text-slate-700 text-sm font-semibold">
                                        ¿Cuántas de estas tienes?
                                    </label>
                                    <input
                                        type="number"
                                        min="1"
                                        value={data.total_units}
                                        onChange={(e) =>
                                            handleTotalUnitsChange(e.target.value)
                                        }
                                        className="w-full rounded-lg border-slate-300 h-12 px-4"
                                    />
                                </div>

                                {/* Descripción */}
                                <div className="md:col-span-2 flex flex-col gap-2">
                                    <label className="text-slate-700 text-sm font-semibold">
                                        Descripción (Opcional)
                                    </label>
                                    <textarea
                                        value={data.description}
                                        onChange={(e) =>
                                            setData(
                                                "description",
                                                e.target.value,
                                            )
                                        }
                                        rows={3}
                                        className="w-full rounded-lg border-slate-300 px-4 py-3 resize-none"
                                    />
                                </div>

                                {/* Amenidades */}
                                {amenities.length > 0 && (
                                    <div className="md:col-span-2 flex flex-col gap-3">
                                        <label className="text-slate-700 text-sm font-semibold">
                                            Amenidades
                                        </label>
                                        <div className="flex flex-wrap gap-3">
                                            {amenities.map((amenity) => {
                                                const checked =
                                                    data.amenity_ids.includes(
                                                        amenity.id,
                                                    );
                                                return (
                                                    <label
                                                        key={amenity.id}
                                                        className={`flex items-center gap-2 px-4 py-2 rounded-full cursor-pointer border transition-all ${
                                                            checked
                                                                ? "border-blue-600 bg-blue-50 text-blue-700"
                                                                : "bg-slate-100 border-transparent hover:bg-slate-200"
                                                        }`}
                                                    >
                                                        <input
                                                            type="checkbox"
                                                            checked={checked}
                                                            onChange={() =>
                                                                toggleAmenity(
                                                                    amenity.id,
                                                                )
                                                            }
                                                            className="hidden"
                                                        />
                                                        <span className="text-sm font-medium">
                                                            {amenity.name}
                                                        </span>
                                                    </label>
                                                );
                                            })}
                                        </div>
                                    </div>
                                )}

                                {/* Números de habitación */}
                                <div className="md:col-span-2 flex flex-col gap-3">
                                    <label className="text-slate-700 text-sm font-semibold">
                                        Número de habitaciones
                                        <span className="ml-2 text-xs font-normal text-slate-400">
                                            (uno por cada unidad)
                                        </span>
                                    </label>
                                    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
                                        {data.room_numbers.map((num, idx) => (
                                            <div key={idx} className="flex flex-col gap-1">
                                                <label className="text-xs text-slate-500">
                                                    Hab. {idx + 1}
                                                </label>
                                                <input
                                                    type="text"
                                                    value={num}
                                                    onChange={(e) =>
                                                        handleRoomNumberChange(idx, e.target.value)
                                                    }
                                                    placeholder={`Ej: 10${idx + 1}`}
                                                    className="w-full rounded-lg border-slate-300 h-10 px-3 text-sm"
                                                />
                                            </div>
                                        ))}
                                    </div>
                                    {errors.room_numbers && (
                                        <p className="text-red-500 text-xs">{errors.room_numbers}</p>
                                    )}
                                </div>
                            </div>
                        </div>

                        <div className="flex items-center justify-center">
                            <button
                                type="submit"
                                disabled={processing}
                                className="px-12 py-4 bg-blue-600 text-white font-bold rounded-xl shadow-lg hover:bg-blue-700 transition-all flex items-center gap-2 disabled:bg-slate-400"
                            >
                                {processing
                                    ? "Guardando..."
                                    : "Finalizar y Guardar"}
                                {!processing && (
                                    <span className="material-symbols-outlined">
                                        check_circle
                                    </span>
                                )}
                            </button>
                        </div>
                    </form>
                </div>
            </main>
        </div>
    );
}

AddRooms.layout = (page) => <DashboardLayout>{page}</DashboardLayout>;
