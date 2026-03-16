import React from "react";
import DashboardLayout from "@/Pages/DashboardLayout";
import { Head, Link, router } from "@inertiajs/react";
import { BedDouble, Plus, Edit2, Archive, CheckCircle2, ChevronRight, ChevronLeft } from "lucide-react";

const StatCard = ({ label, value, Icon }) => (
    <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
        <div className="p-2.5 rounded-xl inline-block mb-3 bg-[#132B45]">
            <Icon size={20} color="#C9A24D" />
        </div>
        <p className="text-sm font-medium text-gray-500">{label}</p>
        <h3 className="text-2xl font-extrabold mt-1 text-[#0B1F33]">{value}</h3>
    </div>
);

export default function HabitacionesIndex({ rooms = { data: [] }, kpis = { total_rooms: 0, active_types: 0, avg_price: 0 } }) {
    const goToPage = (url) => { if (url) router.visit(url); };

    return (
        <div className="p-6 sm:p-8 min-h-screen">
            <Head title="Mis Habitaciones" />

            <div className="mb-8 flex flex-wrap items-start justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-extrabold tracking-tight text-[#0B1F33]">
                        Mis Habitaciones <span className="text-[#C9A24D]">.</span>
                    </h1>
                    <p className="text-sm mt-0.5 text-[#2A2A2A] opacity-50">
                        Administra los tipos de habitaciones de tus propiedades
                    </p>
                </div>
                <Link
                    href="/host/rooms/new"
                    className="flex items-center gap-2 px-4 py-2.5 text-sm font-bold text-white rounded-xl transition-all"
                    style={{ backgroundColor: "#F16E22" }}
                >
                    <Plus size={16} /> Agregar Habitación
                </Link>
            </div>

            {/* KPIs */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 mb-8">
                <StatCard label="Capacidad Total (Unidades)" value={kpis.total_rooms} Icon={BedDouble} />
                <StatCard label="Tipos Activos" value={kpis.active_types} Icon={CheckCircle2} />
                <StatCard label="Precio Promedio (Base)" value={`S/ ${kpis.avg_price}`} Icon={BedDouble} />
            </div>

            {/* Tabla */}
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead>
                            <tr className="bg-[#f9fafb]">
                                {["Habitación", "Propiedad", "Unidades Físicas", "Precio Base", "Ocup. Máx", "Estado", "Acciones"].map((h) => (
                                    <th key={h} className="px-6 py-4 text-[11px] font-bold uppercase tracking-wider text-[#2A2A2A] opacity-45">
                                        {h}
                                    </th>
                                ))}
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-50">
                            {rooms.data.map((r) => (
                                <tr key={r.id} className="hover:bg-gray-50/60 transition-colors">
                                    <td className="px-6 py-4">
                                        <p className="text-sm font-bold text-[#0B1F33]">{r.name}</p>
                                        <p className="text-xs text-gray-400 mt-0.5">{r.category_name}</p>
                                    </td>
                                    <td className="px-6 py-4 text-sm font-medium text-gray-600">
                                        {r.property_name}
                                    </td>
                                    <td className="px-6 py-4">
                                        <div className="flex items-center gap-2">
                                            <span className="text-sm font-bold text-[#0B1F33]">{r.total_units}</span>
                                            <span className="text-[10px] uppercase font-bold text-gray-400 bg-gray-100 px-1.5 py-0.5 rounded">declaradas</span>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4">
                                        <span className="text-sm font-bold text-green-600">S/ {r.base_price}</span>
                                    </td>
                                    <td className="px-6 py-4 text-sm font-medium text-gray-500">
                                        {r.max_occupancy} pax
                                    </td>
                                    <td className="px-6 py-4">
                                        {r.is_active ? (
                                            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold bg-green-50 text-green-700">
                                                Activa
                                            </span>
                                        ) : (
                                            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold bg-gray-100 text-gray-600">
                                                Inactiva
                                            </span>
                                        )}
                                    </td>
                                    <td className="px-6 py-4">
                                        <div className="flex items-center gap-2">
                                            <button className="p-2 text-gray-400 hover:text-[#4A90E2] hover:bg-[#4A90E2]/10 rounded-lg transition-colors" title="Editar">
                                                <Edit2 size={16} />
                                            </button>
                                            <button className="p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors" title="Desactivar">
                                                <Archive size={16} />
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                            {rooms.data.length === 0 && (
                                <tr>
                                    <td colSpan="7" className="px-6 py-12 text-center">
                                        <div className="w-12 h-12 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-3">
                                            <BedDouble size={20} className="text-gray-400" />
                                        </div>
                                        <p className="text-sm font-bold text-[#0B1F33]">No tienes habitaciones</p>
                                        <p className="text-sm text-gray-400 mt-1">Empieza creando el primer tipo de habitación para que tus huéspedes puedan reservar.</p>
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>

                {/* Pagination */}
                {(rooms.prev_page_url || rooms.next_page_url) && (
                    <div className="px-6 py-4 flex items-center justify-between border-t border-gray-50">
                        <p className="text-xs text-gray-400">
                            Página {rooms.current_page} de {rooms.last_page}
                        </p>
                        <div className="flex gap-2">
                            <button
                                onClick={() => goToPage(rooms.prev_page_url)}
                                disabled={!rooms.prev_page_url}
                                className="p-2 rounded-lg border border-gray-200 disabled:opacity-30 hover:bg-gray-50"
                            >
                                <ChevronLeft size={16} />
                            </button>
                            <button
                                onClick={() => goToPage(rooms.next_page_url)}
                                disabled={!rooms.next_page_url}
                                className="p-2 rounded-lg border border-gray-200 disabled:opacity-30 hover:bg-gray-50"
                            >
                                <ChevronRight size={16} />
                            </button>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}

HabitacionesIndex.layout = (page) => <DashboardLayout>{page}</DashboardLayout>;
