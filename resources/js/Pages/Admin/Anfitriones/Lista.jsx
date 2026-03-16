import React, { useState } from "react";
import DashboardLayout from "@/Pages/DashboardLayout";
import { Head, Link, router, usePage } from "@inertiajs/react";
import {
    Search,
    Plus,
    Edit,
    Eye,
    Trash2,
    CheckCircle,
    XCircle,
} from "lucide-react";

export default function ListaAnfitriones({ anfitriones, filters }) {
    const [searchTerm, setSearchTerm] = useState(filters.search || "");
    const [selectedHost, setSelectedHost] = useState(null);

    const handleSearch = (e) => {
        e.preventDefault();
        router.get(
            route("admin.hosts.index"),
            { search: searchTerm },
            { preserveState: true },
        );
    };

    const deleteHost = (id) => {
        if (
            confirm(
                "¿Estás seguro de eliminar este anfitrión? Esta acción es irreversible.",
            )
        ) {
            router.delete(route("admin.hosts.destroy", id));
        }
    };

    return (
        <div className="p-4 sm:p-8 min-h-screen">
            <Head title="Panel de Anfitriones" />

            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
                <div>
                    <h1
                        className="text-2xl font-extrabold tracking-tight"
                        style={{ color: "#0B1F33" }}
                    >
                        Anfitriones
                    </h1>
                    <p
                        className="text-sm mt-1"
                        style={{ color: "#2A2A2A", opacity: 0.6 }}
                    >
                        Gestiona los perfiles, saldos y verificaciones de tus
                        socios.
                    </p>
                </div>
                <Link
                    href={route("admin.hosts.create")}
                    className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl font-semibold transition-all shadow-sm text-white"
                    style={{ backgroundColor: "#C9A24D" }}
                    onMouseEnter={(e) =>
                        (e.currentTarget.style.backgroundColor = "#E2C17D")
                    }
                    onMouseLeave={(e) =>
                        (e.currentTarget.style.backgroundColor = "#C9A24D")
                    }
                >
                    <Plus size={18} />
                    Nuevo Anfitrión
                </Link>
            </div>

            {/* Filtros y Búsqueda */}
            <div className="bg-white p-4 rounded-2xl shadow-sm border border-gray-100 mb-6">
                <form onSubmit={handleSearch} className="relative flex-1">
                    <Search
                        className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                        size={18}
                    />
                    <input
                        type="text"
                        placeholder="Buscar por nombre, RUC o email..."
                        className="w-full pl-10 pr-4 py-2.5 bg-gray-50 border-none rounded-xl text-sm focus:outline-none focus:ring-2"
                        style={{ "--tw-ring-color": "#C9A24D" }}
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </form>
            </div>

            {/* Tabla */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr
                                className="border-b border-gray-100"
                                style={{ backgroundColor: "#0B1F33" }}
                            >
                                <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-white opacity-80">
                                    Anfitrión
                                </th>
                                <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-white opacity-80">
                                    Identificación
                                </th>
                                <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-white opacity-80">
                                    Saldo
                                </th>
                                <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-white opacity-80">
                                    Estado
                                </th>
                                <th className="px-6 py-4 text-right text-xs font-bold uppercase tracking-wider text-white opacity-80">
                                    Acciones
                                </th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-50">
                            {anfitriones.data.map((host) => (
                                <tr
                                    key={host.id}
                                    className="hover:bg-gray-50/80 transition-colors group"
                                >
                                    <td className="px-6 py-4">
                                        <div className="flex items-center gap-3">
                                            <div
                                                className="h-10 w-10 rounded-full flex items-center justify-center font-bold text-white"
                                                style={{
                                                    backgroundColor: "#132B45",
                                                }}
                                            >
                                                {host.name.charAt(0)}
                                            </div>
                                            <div>
                                                <div
                                                    className="font-semibold"
                                                    style={{ color: "#0B1F33" }}
                                                >
                                                    {host.name}
                                                </div>
                                                <div className="text-xs text-gray-500">
                                                    {host.email}
                                                </div>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4">
                                        <div
                                            className="text-sm font-medium"
                                            style={{ color: "#2A2A2A" }}
                                        >
                                            {host.document_number || "S/D"}
                                        </div>
                                        <div
                                            className="text-[10px] font-bold uppercase"
                                            style={{ color: "#C9A24D" }}
                                        >
                                            {host.host_profile?.ruc ||
                                                "Sin RUC"}
                                        </div>
                                    </td>
                                    <td className="px-6 py-4">
                                        <span
                                            className="text-sm font-bold"
                                            style={{
                                                color:
                                                    host.host_profile
                                                        ?.balance <=
                                                    host.host_profile
                                                        ?.low_balance_threshold
                                                        ? "#ef4444"
                                                        : "#10b981",
                                            }}
                                        >
                                            S/ {host.host_profile?.balance}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4">
                                        <span
                                            className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium"
                                            style={
                                                host.status === "active"
                                                    ? {
                                                          backgroundColor:
                                                              "#d1fae5",
                                                          color: "#065f46",
                                                      }
                                                    : {
                                                          backgroundColor:
                                                              "#fee2e2",
                                                          color: "#991b1b",
                                                      }
                                            }
                                        >
                                            {host.status === "active"
                                                ? "Activo"
                                                : "Inactivo"}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4 text-right">
                                        <div className="flex justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                            <button
                                                onClick={() =>
                                                    setSelectedHost(host)
                                                }
                                                className="p-2 text-gray-400 hover:bg-gray-100 rounded-lg transition-colors"
                                                style={{
                                                    "--hover-color": "#C9A24D",
                                                }}
                                            >
                                                <Eye size={18} />
                                            </button>
                                            <Link
                                                href={route(
                                                    "admin.hosts.edit",
                                                    host.id,
                                                )}
                                                className="p-2 text-gray-400 hover:bg-blue-50 hover:text-blue-600 rounded-lg transition-colors"
                                            >
                                                <Edit size={18} />
                                            </Link>
                                            <button
                                                onClick={() =>
                                                    deleteHost(host.id)
                                                }
                                                className="p-2 text-gray-400 hover:bg-red-50 hover:text-red-600 rounded-lg transition-colors"
                                            >
                                                <Trash2 size={18} />
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* Modal de Detalles */}
            {selectedHost && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm">
                    <div className="bg-white rounded-3xl w-full max-w-lg overflow-hidden shadow-2xl">
                        <div
                            className="p-6 border-b border-gray-100 flex justify-between items-center"
                            style={{ backgroundColor: "#0B1F33" }}
                        >
                            <h3 className="text-lg font-bold text-white">
                                Detalles del Anfitrión
                            </h3>
                            <button
                                onClick={() => setSelectedHost(null)}
                                className="text-white/60 hover:text-white transition-colors"
                            >
                                <XCircle />
                            </button>
                        </div>
                        <div className="p-6 space-y-4">
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <p
                                        className="text-[10px] uppercase font-bold tracking-widest"
                                        style={{ color: "#C9A24D" }}
                                    >
                                        Empresa
                                    </p>
                                    <p
                                        className="text-sm font-semibold"
                                        style={{ color: "#0B1F33" }}
                                    >
                                        {selectedHost.host_profile
                                            ?.business_name || "No registrada"}
                                    </p>
                                </div>
                                <div>
                                    <p
                                        className="text-[10px] uppercase font-bold tracking-widest"
                                        style={{ color: "#C9A24D" }}
                                    >
                                        RUC
                                    </p>
                                    <p
                                        className="text-sm font-semibold"
                                        style={{ color: "#0B1F33" }}
                                    >
                                        {selectedHost.host_profile?.ruc || "-"}
                                    </p>
                                </div>
                                <div>
                                    <p
                                        className="text-[10px] uppercase font-bold tracking-widest"
                                        style={{ color: "#C9A24D" }}
                                    >
                                        Teléfono
                                    </p>
                                    <p
                                        className="text-sm font-semibold"
                                        style={{ color: "#0B1F33" }}
                                    >
                                        {selectedHost.phone || "-"}
                                    </p>
                                </div>
                                <div>
                                    <p
                                        className="text-[10px] uppercase font-bold tracking-widest"
                                        style={{ color: "#C9A24D" }}
                                    >
                                        Verificación
                                    </p>
                                    <p
                                        className="text-sm font-bold"
                                        style={{
                                            color: selectedHost.host_profile
                                                ?.is_verified
                                                ? "#10b981"
                                                : "#f59e0b",
                                        }}
                                    >
                                        {selectedHost.host_profile?.is_verified
                                            ? "Verificado"
                                            : "Pendiente"}
                                    </p>
                                </div>
                            </div>
                            <div className="pt-4 border-t border-gray-100">
                                <p
                                    className="text-[10px] uppercase font-bold tracking-widest mb-1"
                                    style={{ color: "#C9A24D" }}
                                >
                                    Bio / Notas
                                </p>
                                <p className="text-sm text-gray-600 italic">
                                    "
                                    {selectedHost.host_profile?.bio ||
                                        "Sin biografía disponible"}
                                    "
                                </p>
                            </div>
                        </div>
                        <div className="p-4 bg-gray-50 flex justify-end">
                            <button
                                onClick={() => setSelectedHost(null)}
                                className="px-6 py-2 bg-white border border-gray-200 rounded-xl text-sm font-bold shadow-sm hover:bg-gray-50 transition-colors"
                                style={{ color: "#0B1F33" }}
                            >
                                Cerrar
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}

ListaAnfitriones.layout = (page) => <DashboardLayout>{page}</DashboardLayout>;
