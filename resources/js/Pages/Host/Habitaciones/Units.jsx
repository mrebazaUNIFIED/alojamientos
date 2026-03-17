import React from "react";
import DashboardLayout from "@/Pages/DashboardLayout";
import { Head, Link } from "@inertiajs/react";
import { ArrowLeft, Edit2, Image as ImageIcon, CheckCircle2, AlertCircle, LayoutGrid } from "lucide-react";

export default function UnitsIndex({ roomType, rooms }) {
    return (
        <div className="p-6 sm:p-8 min-h-screen">
            <Head title={`Unidades - ${roomType.name}`} />

            <div className="mb-8">
                <Link
                    href={route('host.rooms.index')}
                    className="inline-flex items-center text-sm font-medium text-gray-500 hover:text-[#0B1F33] transition-colors mb-4"
                >
                    <ArrowLeft size={16} className="mr-1" /> Volver a tipos de habitación
                </Link>

                <div className="flex flex-wrap items-end justify-between gap-4">
                    <div>
                        <h1 className="text-2xl font-extrabold tracking-tight text-[#0B1F33]">
                            Unidades de {roomType.name} <span className="text-[#C9A24D]">.</span>
                        </h1>
                        <p className="text-sm mt-0.5 text-[#2A2A2A] opacity-50">
                            Gestiona cada habitación física, sus fotos y estado.
                        </p>
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {rooms.map((room) => (
                    <div key={room.id} className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden hover:shadow-md transition-shadow">
                        <div className="p-6">
                            <div className="flex justify-between items-start mb-4">
                                <div className="flex items-center gap-3">
                                    <div className="w-12 h-12 bg-[#132B45] rounded-xl flex items-center justify-center">
                                        <span className="text-lg font-black text-[#C9A24D]">{room.room_number}</span>
                                    </div>
                                    <div>
                                        <p className="text-xs font-bold text-gray-400 uppercase tracking-wider">Número</p>
                                        <div className="flex items-center gap-1.5 mt-0.5">
                                            {room.status === 'available' ? (
                                                <span className="flex items-center gap-1 text-[10px] font-bold text-green-600 bg-green-50 px-2 py-0.5 rounded-full">
                                                    <CheckCircle2 size={10} /> Disponible
                                                </span>
                                            ) : (
                                                <span className="flex items-center gap-1 text-[10px] font-bold text-amber-600 bg-amber-50 px-2 py-0.5 rounded-full">
                                                    <AlertCircle size={10} /> {room.status}
                                                </span>
                                            )}
                                        </div>
                                    </div>
                                </div>
                                <Link
                                    href={route('host.rooms.units.edit', room.id)}
                                    className="p-2 text-gray-400 hover:text-[#4A90E2] hover:bg-[#4A90E2]/10 rounded-lg transition-colors"
                                >
                                    <Edit2 size={18} />
                                </Link>
                            </div>

                            <div className="grid grid-cols-2 gap-4 mt-6 pt-6 border-t border-gray-50">
                                <div>
                                    <p className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Fotos</p>
                                    <div className="flex items-center gap-1.5 mt-1 text-[#0B1F33]">
                                        <ImageIcon size={14} />
                                        <span className="text-sm font-bold">{room.images_count} fotos</span>
                                    </div>
                                </div>

                            </div>
                        </div>

                        <Link
                            href={route('host.rooms.units.edit', room.id)}
                            className="block w-full py-3 bg-gray-50 text-center text-xs font-bold text-[#0B1F33] hover:bg-[#C9A24D] hover:text-white transition-all uppercase tracking-widest"
                        >
                            Gestionar Habitación
                        </Link>
                    </div>
                ))}

                {rooms.length === 0 && (
                    <div className="col-span-full bg-white rounded-2xl border border-dashed border-gray-200 p-12 text-center">
                        <LayoutGrid size={40} className="mx-auto text-gray-300 mb-4" />
                        <h3 className="text-lg font-bold text-[#0B1F33]">No hay unidades registradas</h3>
                        <p className="text-sm text-gray-500 mt-2">Parece que este tipo de habitación no tiene unidades físicas creadas.</p>
                    </div>
                )}
            </div>
        </div>
    );
}

UnitsIndex.layout = (page) => <DashboardLayout>{page}</DashboardLayout>;
