import { useState } from "react";
import { useForm, router } from "@inertiajs/react";
import DashboardLayout from "@/Pages/DashboardLayout";
import { FiPlus, FiEdit2, FiX, FiCheck, FiEyeOff } from "react-icons/fi";

// ─── Modal ────────────────────────────────────────────────────────────────────
function CategoryModal({ category = null, onClose }) {
    const isEdit = !!category;

    const { data, setData, post, put, processing, errors, reset } = useForm({
        name: category?.name ?? "",
        description: category?.description ?? "",
        icon: category?.icon ?? "",
    });

    const submit = () => {
        if (isEdit) {
            put(route("host.rooms.categories.update", category.id), {
                onSuccess: () => {
                    reset();
                    onClose();
                },
            });
        } else {
            post(route("host.rooms.categories.store"), {
                onSuccess: () => {
                    reset();
                    onClose();
                },
            });
        }
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
            <div className="w-full max-w-md bg-white rounded-2xl shadow-2xl overflow-hidden">
                {/* Header */}
                <div className="flex items-center justify-between px-7 pt-6 pb-5 border-b border-slate-100">
                    <div>
                        <p className="text-xs font-semibold text-slate-400 uppercase tracking-widest mb-0.5">
                            {isEdit ? "Editar" : "Nueva"}
                        </p>
                        <h2 className="text-lg font-bold text-slate-900">
                            Categoría de habitación
                        </h2>
                    </div>
                    <button
                        onClick={onClose}
                        className="w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 flex items-center justify-center text-slate-500 transition-colors cursor-pointer"
                    >
                        <FiX size={16} />
                    </button>
                </div>

                {/* Body */}
                <div className="px-7 py-6 flex flex-col gap-4">
                    <div>
                        <label className="block text-sm font-semibold text-slate-700 mb-1.5">
                            Nombre <span className="text-red-400">*</span>
                        </label>
                        <input
                            value={data.name}
                            onChange={(e) => setData("name", e.target.value)}
                            placeholder="Ej: Suite, Doble, Familiar"
                            className={`w-full px-3.5 py-2.5 text-sm border rounded-xl outline-none transition-colors text-slate-900
                                ${
                                    errors.name
                                        ? "border-red-300 focus:border-red-400"
                                        : "border-slate-200 focus:border-slate-400"
                                }`}
                        />
                        {errors.name && (
                            <p className="text-xs text-red-500 mt-1">
                                {errors.name}
                            </p>
                        )}
                    </div>

                    <div>
                        <label className="block text-sm font-semibold text-slate-700 mb-1.5">
                            Descripción
                        </label>
                        <textarea
                            value={data.description}
                            onChange={(e) =>
                                setData("description", e.target.value)
                            }
                            placeholder="Descripción opcional..."
                            rows={3}
                            className="w-full px-3.5 py-2.5 text-sm border border-slate-200 rounded-xl outline-none focus:border-slate-400 transition-colors text-slate-900 resize-none"
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-semibold text-slate-700 mb-1.5">
                            Ícono{" "}
                            <span className="font-normal text-slate-400">
                                (emoji)
                            </span>
                        </label>
                        <input
                            value={data.icon}
                            onChange={(e) => setData("icon", e.target.value)}
                            placeholder="🛏️"
                            className="w-full px-3.5 py-2.5 text-sm border border-slate-200 rounded-xl outline-none focus:border-slate-400 transition-colors text-slate-900"
                        />
                    </div>
                </div>

                {/* Footer */}
                <div className="px-7 pb-6 flex justify-end gap-2.5">
                    <button
                        onClick={onClose}
                        className="px-4 py-2.5 text-sm font-semibold text-slate-600 bg-slate-100 hover:bg-slate-200 rounded-xl transition-colors cursor-pointer"
                    >
                        Cancelar
                    </button>
                    <button
                        onClick={submit}
                        disabled={processing}
                        className="px-4 py-2.5 text-sm font-semibold text-white bg-slate-900 hover:bg-slate-700 rounded-xl transition-colors disabled:opacity-50 cursor-pointer"
                    >
                        {processing
                            ? "Guardando..."
                            : isEdit
                              ? "Guardar cambios"
                              : "Crear categoría"}
                    </button>
                </div>
            </div>
        </div>
    );
}

// ─── Fila de categoría ────────────────────────────────────────────────────────
function CategoryRow({ category, onEdit }) {
    const [toggling, setToggling] = useState(false);

    const handleToggle = () => {
        setToggling(true);
        router.patch(
            route("host.rooms.categories.toggle", category.id),
            {},
            {
                onFinish: () => setToggling(false),
            },
        );
    };

    return (
        <div
            className={`flex items-center gap-3.5 px-5 py-3.5 rounded-xl border transition-all
            ${
                category.is_active
                    ? "bg-white border-slate-200"
                    : "bg-slate-50 border-slate-100 opacity-60"
            }`}
        >
            {/* Ícono */}
            <div
                className={`w-10 h-10 rounded-xl flex items-center justify-center text-xl flex-shrink-0
                ${category.is_active ? "bg-blue-50" : "bg-slate-100"}`}
            >
                {category.icon || "🛏️"}
            </div>

            {/* Info */}
            <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                    <span className="font-semibold text-sm text-slate-900">
                        {category.name}
                    </span>
                    <span
                        className={`text-xs font-semibold px-2 py-0.5 rounded-full
                        ${
                            category.is_active
                                ? "bg-green-100 text-green-700"
                                : "bg-slate-100 text-slate-400"
                        }`}
                    >
                        {category.is_active ? "Activa" : "Inactiva"}
                    </span>
                </div>
                {category.description && (
                    <p className="text-xs text-slate-400 mt-0.5 truncate">
                        {category.description}
                    </p>
                )}
            </div>

            {/* Contador de tipos */}
            <div className="text-center flex-shrink-0">
                <p className="text-base font-bold text-slate-900 leading-none">
                    {category.room_types_count ?? 0}
                </p>
                <p className="text-xs text-slate-400 mt-0.5">tipos</p>
            </div>

            {/* Acciones */}
            <div className="flex gap-1.5 flex-shrink-0">
                <button
                    onClick={() => onEdit(category)}
                    className="w-8 h-8 rounded-lg border border-slate-200 bg-slate-50 hover:bg-slate-100 flex items-center justify-center text-slate-500 transition-colors cursor-pointer"
                    title="Editar"
                >
                    <FiEdit2 size={13} />
                </button>
                <button
                    onClick={handleToggle}
                    disabled={toggling}
                    className={`w-8 h-8 rounded-lg border flex items-center justify-center transition-colors disabled:opacity-50 cursor-pointer
                        ${
                            category.is_active
                                ? "bg-red-50 border-red-100 hover:bg-red-100 text-red-500"
                                : "bg-green-50 border-green-100 hover:bg-green-100 text-green-600"
                        }`}
                    title={category.is_active ? "Desactivar" : "Activar"}
                >
                    {category.is_active ? (
                        <FiEyeOff size={13} />
                    ) : (
                        <FiCheck size={13} />
                    )}
                </button>
            </div>
        </div>
    );
}

// ─── Page ─────────────────────────────────────────────────────────────────────
export default function CategoriasPage({ categories = [] }) {
    const [modal, setModal] = useState(null); // null | "new" | category object

    const activeCount = categories.filter((c) => c.is_active).length;
    const inactiveCount = categories.length - activeCount;

    return (
        <div className="max-w-2xl mx-auto px-6 py-8">
            {/* Header */}
            <div className="mb-7">
                <p className="text-xs font-semibold text-slate-400 uppercase tracking-widest mb-1">
                    Gestión
                </p>
                <div className="flex items-start justify-between gap-4">
                    <div>
                        <h1 className="text-2xl font-extrabold text-slate-900">
                            Categorías de habitación
                        </h1>
                        <p className="text-sm text-slate-400 mt-1">
                            {activeCount} activas · {inactiveCount} inactivas
                        </p>
                    </div>
                    <button
                        onClick={() => setModal("new")}
                        className="flex items-center gap-1.5 px-4 py-2.5 text-sm font-semibold text-white bg-slate-900 hover:bg-slate-700 rounded-xl transition-colors flex-shrink-0 cursor-pointer"
                    >
                        <FiPlus size={16} /> Nueva categoría
                    </button>
                </div>
            </div>

            {/* Lista */}
            {categories.length === 0 ? (
                <div className="text-center py-16 bg-slate-50 rounded-2xl border-2 border-dashed border-slate-200">
                    <p className="text-4xl mb-2">🛏️</p>
                    <p className="font-semibold text-slate-800 mb-1">
                        Sin categorías aún
                    </p>
                    <p className="text-sm text-slate-400 mb-5">
                        Crea tu primera categoría para organizar tus
                        habitaciones
                    </p>
                </div>
            ) : (
                <div className="flex flex-col gap-2">
                    {categories.map((cat) => (
                        <CategoryRow
                            key={cat.id}
                            category={cat}
                            onEdit={(cat) => setModal(cat)}
                        />
                    ))}
                </div>
            )}

            {/* Modal */}
            {modal !== null && (
                <CategoryModal
                    category={modal === "new" ? null : modal}
                    onClose={() => setModal(null)}
                />
            )}
        </div>
    );
}

CategoriasPage.layout = (page) => <DashboardLayout>{page}</DashboardLayout>;
