import React from "react";
import DashboardLayout from "@/Pages/DashboardLayout";
import { Head, Link, useForm } from "@inertiajs/react";
import { Save, ArrowLeft, Building, Tags } from "lucide-react";

export default function CrearHabitacion({ properties, categories }) {
    const { data, setData, post, processing, errors } = useForm({
        property_id: properties.length === 1 ? properties[0].id : "",
        room_category_id: "",
        name: "",
        base_price: "",
        max_occupancy: 2,
        total_units: 1,
    });

    const submit = (e) => {
        e.preventDefault();
        post("/host/rooms");
    };

    return (
        <div className="p-6 sm:p-8 min-h-screen">
            <Head title="Nueva Habitación" />

            <div className="mb-8 flex items-center justify-between">
                <div>
                    <h1 className="text-2xl font-extrabold tracking-tight text-[#0B1F33]">
                        Nueva Habitación <span className="text-[#C9A24D]">.</span>
                    </h1>
                    <p className="text-sm mt-0.5 text-[#2A2A2A] opacity-50">
                        Define las características de tu nuevo tipo de habitación
                    </p>
                </div>
                <Link
                    href="/host/rooms"
                    className="flex items-center gap-2 px-4 py-2 text-sm font-bold text-gray-600 bg-white border border-gray-200 hover:bg-gray-50 rounded-xl transition-all shadow-sm"
                >
                    <ArrowLeft size={16} /> Volver
                </Link>
            </div>

            <div className="max-w-3xl bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
                <form onSubmit={submit} className="p-6 sm:p-8 space-y-6">
                    {/* Selectors */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                        <div>
                            <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">
                                <Building size={12} className="inline mr-1" /> Propiedad
                            </label>
                            <select
                                value={data.property_id}
                                onChange={(e) => setData("property_id", e.target.value)}
                                className="w-full bg-gray-50 border border-gray-200 text-gray-900 text-sm rounded-xl focus:ring-[#C9A24D] focus:border-[#C9A24D] block p-3 font-medium transition-colors"
                            >
                                <option value="">Selecciona una propiedad</option>
                                {properties.map((p) => (
                                    <option key={p.id} value={p.id}>{p.name}</option>
                                ))}
                            </select>
                            {errors.property_id && <p className="text-red-500 text-xs font-bold mt-1.5">{errors.property_id}</p>}
                        </div>
                        <div>
                            <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">
                                <Tags size={12} className="inline mr-1" /> Categoría
                            </label>
                            <select
                                value={data.room_category_id}
                                onChange={(e) => setData("room_category_id", e.target.value)}
                                className="w-full bg-gray-50 border border-gray-200 text-gray-900 text-sm rounded-xl focus:ring-[#C9A24D] focus:border-[#C9A24D] block p-3 font-medium transition-colors"
                            >
                                <option value="">Selecciona categoría</option>
                                {categories.map((c) => (
                                    <option key={c.id} value={c.id}>{c.name}</option>
                                ))}
                            </select>
                            {errors.room_category_id && <p className="text-red-500 text-xs font-bold mt-1.5">{errors.room_category_id}</p>}
                        </div>
                    </div>

                    <div className="border-t border-gray-50 my-6"></div>

                    {/* Inputs */}
                    <div className="space-y-6">
                        <div>
                            <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">Nombre de Habitación</label>
                            <input
                                type="text"
                                placeholder="Ej: Suite Presidencial"
                                value={data.name}
                                onChange={(e) => setData("name", e.target.value)}
                                className="w-full bg-white border border-gray-200 text-[#0B1F33] text-sm rounded-xl focus:ring-[#C9A24D] focus:border-[#C9A24D] block p-3 font-medium transition-colors"
                            />
                            {errors.name && <p className="text-red-500 text-xs font-bold mt-1.5">{errors.name}</p>}
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                            <div>
                                <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">Capacidad (Pax)</label>
                                <input
                                    type="number"
                                    min="1"
                                    value={data.max_occupancy}
                                    onChange={(e) => setData("max_occupancy", e.target.value)}
                                    className="w-full bg-white border border-gray-200 text-[#0B1F33] text-sm rounded-xl focus:ring-[#C9A24D] focus:border-[#C9A24D] block p-3 font-medium transition-colors"
                                />
                                {errors.max_occupancy && <p className="text-red-500 text-xs font-bold mt-1.5">{errors.max_occupancy}</p>}
                            </div>
                            <div>
                                <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">Unidades (Físicas)</label>
                                <input
                                    type="number"
                                    min="1"
                                    value={data.total_units}
                                    onChange={(e) => setData("total_units", e.target.value)}
                                    className="w-full bg-white border border-gray-200 text-[#0B1F33] text-sm rounded-xl focus:ring-[#C9A24D] focus:border-[#C9A24D] block p-3 font-medium transition-colors"
                                />
                                {errors.total_units && <p className="text-red-500 text-xs font-bold mt-1.5">{errors.total_units}</p>}
                            </div>
                            <div>
                                <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">Precio Base (S/)</label>
                                <input
                                    type="number"
                                    min="0"
                                    step="0.01"
                                    placeholder="0.00"
                                    value={data.base_price}
                                    onChange={(e) => setData("base_price", e.target.value)}
                                    className="w-full bg-white border border-gray-200 text-green-600 text-sm rounded-xl focus:ring-[#C9A24D] focus:border-[#C9A24D] block p-3 font-bold transition-colors"
                                />
                                {errors.base_price && <p className="text-red-500 text-xs font-bold mt-1.5">{errors.base_price}</p>}
                            </div>
                        </div>
                    </div>

                    <div className="pt-6 border-t border-gray-50 flex justify-end">
                        <button
                            type="submit"
                            disabled={processing}
                            className="flex items-center gap-2 px-6 py-3 text-sm font-bold text-white rounded-xl transition-all shadow-md hover:shadow-lg hover:-translate-y-0.5 disabled:opacity-50"
                            style={{ backgroundColor: "#132B45" }}
                        >
                            {processing ? "Guardando..." : "Guardar Habitación"} <Save size={16} />
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}

CrearHabitacion.layout = (page) => <DashboardLayout>{page}</DashboardLayout>;
