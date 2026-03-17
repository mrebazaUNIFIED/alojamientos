import React, { useState, useRef } from "react";
import DashboardLayout from "@/Pages/DashboardLayout";
import { Head, Link, useForm, router } from "@inertiajs/react";
import { ArrowLeft, Save, Upload, X, CheckCircle, Trash2, Camera, Info } from "lucide-react";

export default function EditUnit({ room }) {
    const { data, setData, post, processing, errors } = useForm({
        room_number: room.room_number || "",
        status: room.status || "available",
        notes: room.notes || "",
    });

    const [isDragging, setIsDragging] = useState(false);
    const fileInputRef = useRef(null);

    const handleSubmit = (e) => {
        e.preventDefault();
        post(route("host.rooms.units.update", room.id));
    };

    const handleFileUpload = (e) => {
        const file = e.target.files[0];
        if (!file) return;

        const formData = new FormData();
        formData.append("image", file);

        router.post(route("host.rooms.units.images.store", room.id), formData, {
            onSuccess: () => {
                // Image uploaded
            },
        });
    };

    const deleteImage = (imageId) => {
        if (confirm("¿Estás seguro de eliminar esta imagen?")) {
            router.delete(route("host.rooms.units.images.destroy", imageId));
        }
    };

    return (
        <div className="p-6 sm:p-8 min-h-screen bg-slate-50">
            <Head title={`Editar Habitación ${room.room_number}`} />

            <div className="max-w-5xl mx-auto">
                <div className="mb-8">
                    <Link
                        href={route("host.rooms.units", room.room_type_id)}
                        className="inline-flex items-center text-sm font-medium text-gray-500 hover:text-[#0B1F33] transition-colors mb-4"
                    >
                        <ArrowLeft size={16} className="mr-1" /> Volver a unidades
                    </Link>
                    <h1 className="text-3xl font-black tracking-tight text-[#0B1F33]">
                        Gestionar Habitación {room.room_number} <span className="text-[#C9A24D]">.</span>
                    </h1>
                    <p className="text-slate-500 mt-1">
                        Personaliza los detalles y fotos de esta unidad específica.
                    </p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Formulario de Detalles */}
                    <div className="lg:col-span-1 space-y-6">
                        <form onSubmit={handleSubmit} className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
                            <div className="p-6 border-b border-slate-100 bg-slate-50/50">
                                <h2 className="text-lg font-bold text-[#0B1F33] flex items-center gap-2">
                                    <Info size={18} className="text-blue-600" /> Detalles Generales
                                </h2>
                            </div>
                            <div className="p-6 space-y-5">
                                <div>
                                    <label className="block text-sm font-bold text-slate-700 mb-1.5">Número de Habitación</label>
                                    <input
                                        type="text"
                                        value={data.room_number}
                                        onChange={(e) => setData("room_number", e.target.value)}
                                        className="w-full rounded-xl border-slate-200 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 transition-all"
                                    />
                                    {errors.room_number && <p className="text-red-500 text-xs mt-1">{errors.room_number}</p>}
                                </div>

                                <div>
                                    <label className="block text-sm font-bold text-slate-700 mb-1.5">Estado actual</label>
                                    <select
                                        value={data.status}
                                        onChange={(e) => setData("status", e.target.value)}
                                        className="w-full rounded-xl border-slate-200 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 transition-all font-medium"
                                    >
                                        <option value="available">Disponible</option>
                                        <option value="occupied">Ocupada</option>
                                        <option value="maintenance">Mantenimiento</option>
                                        <option value="inactive">Inactiva</option>
                                    </select>
                                </div>

                                <div>
                                    <label className="block text-sm font-bold text-slate-700 mb-1.5">Notas internas (Opcional)</label>
                                    <textarea
                                        value={data.notes}
                                        onChange={(e) => setData("notes", e.target.value)}
                                        rows="3"
                                        placeholder="Ej: El aire acondicionado necesita revisión."
                                        className="w-full rounded-xl border-slate-200 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 transition-all resize-none"
                                    ></textarea>
                                </div>
                            </div>
                            <div className="p-6 bg-slate-50 border-t border-slate-100">
                                <button
                                    type="submit"
                                    disabled={processing}
                                    className="w-full flex items-center justify-center gap-2 bg-[#0B1F33] text-white py-3 rounded-xl font-bold hover:bg-[#1a3a5a] transition-all shadow-lg active:scale-95 disabled:opacity-50"
                                >
                                    <Save size={18} /> {processing ? "Guardando..." : "Guardar Cambios"}
                                </button>
                            </div>
                        </form>
                    </div>

                    {/* Galería de Fotos */}
                    <div className="lg:col-span-2 space-y-6">
                        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
                            <div className="p-6 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
                                <h2 className="text-lg font-bold text-[#0B1F33] flex items-center gap-2">
                                    <Camera size={18} className="text-blue-600" /> Galería de la Habitación
                                </h2>
                                <span className="bg-blue-100 text-blue-700 text-[10px] font-black uppercase px-2 py-1 rounded">
                                    {room.images.length} Fotos
                                </span>
                            </div>

                            <div className="p-6">
                                {/* Upload Zone */}
                                <div
                                    onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
                                    onDragLeave={() => setIsDragging(false)}
                                    onDrop={(e) => {
                                        e.preventDefault();
                                        setIsDragging(false);
                                        const file = e.dataTransfer.files[0];
                                        if (file) handleFileUpload({ target: { files: [file] } });
                                    }}
                                    onClick={() => fileInputRef.current.click()}
                                    className={`
                                        relative group cursor-pointer border-2 border-dashed rounded-3xl p-10 
                                        flex flex-col items-center justify-center gap-3 transition-all
                                        ${isDragging ? 'border-blue-500 bg-blue-50' : 'border-slate-200 hover:border-blue-400 hover:bg-slate-50'}
                                    `}
                                >
                                    <input
                                        type="file"
                                        ref={fileInputRef}
                                        onChange={handleFileUpload}
                                        className="hidden"
                                        accept="image/*"
                                    />
                                    <div className="w-16 h-16 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center transition-transform group-hover:scale-110">
                                        <Upload size={28} />
                                    </div>
                                    <div className="text-center">
                                        <p className="text-base font-bold text-slate-700">Haz clic o arrastra una foto</p>
                                        <p className="text-xs text-slate-400 mt-1">PNG, JPG o WEBP hasta 4MB</p>
                                    </div>
                                </div>

                                {/* Images Grid */}
                                <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 mt-8">
                                    {room.images.map((img) => (
                                        <div key={img.id} className="relative group aspect-[4/3] rounded-2xl overflow-hidden shadow-sm border border-slate-100 bg-slate-50">
                                            <img
                                                src={`/storage/${img.path}`}
                                                alt={img.alt_text}
                                                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                                            />
                                            <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                                                <button
                                                    onClick={() => deleteImage(img.id)}
                                                    className="p-2.5 bg-white text-red-600 rounded-full hover:bg-red-50 transition-colors shadow-lg"
                                                    title="Eliminar"
                                                >
                                                    <Trash2 size={18} />
                                                </button>
                                            </div>
                                            {img.is_cover && (
                                                <div className="absolute top-3 left-3 bg-blue-600 text-white text-[9px] font-black uppercase px-2 py-0.5 rounded-full shadow-lg">
                                                    Portada
                                                </div>
                                            )}
                                        </div>
                                    ))}
                                    
                                    {room.images.length === 0 && (
                                        <div className="col-span-full py-12 text-center text-slate-400">
                                            <div className="mb-2 flex justify-center opacity-20">
                                                <Camera size={48} />
                                            </div>
                                            <p className="text-sm">No has subido fotos de esta habitación aún.</p>
                                        </div>
                                    )}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

EditUnit.layout = (page) => <DashboardLayout>{page}</DashboardLayout>;
