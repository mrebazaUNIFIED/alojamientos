import React, { useState } from "react";
import { useForm, usePage } from "@inertiajs/react";
import {
    FiHome,
    FiMapPin,
    FiPhone,
    FiMail,
    FiGlobe,
    FiClock,
    FiFileText,
    FiEdit,
    FiSave,
    FiAlertCircle,
    FiLoader,
    FiX,
    FiPlus,
    FiCheckCircle,
    FiXCircle,
    FiPauseCircle,
    FiChevronLeft,
    FiChevronRight,
} from "react-icons/fi";
import DashboardLayout from "@/Pages/DashboardLayout";
import { LocationPicker } from "@/Components/map/LocationPicker";

// ── Helpers (sin cambios) ───────────────────────────────────────────────────
const InputField = ({ label, icon: Icon, error, ...props }) => (
    <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
            {label}
        </label>
        <div className="relative">
            {Icon && (
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <Icon className="text-gray-400 text-sm" />
                </div>
            )}
            <input
                className={`w-full border rounded-lg py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 transition
                    ${Icon ? "pl-9 pr-3" : "px-3"}
                    ${error ? "border-red-400" : "border-gray-300"}`}
                {...props}
            />
        </div>
        {error && <p className="text-red-500 text-xs mt-1">{error}</p>}
    </div>
);

const TextAreaField = ({ label, error, ...props }) => (
    <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
            {label}
        </label>
        <textarea
            className={`w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 transition resize-none
                ${error ? "border-red-400" : "border-gray-300"}`}
            rows={3}
            {...props}
        />
        {error && <p className="text-red-500 text-xs mt-1">{error}</p>}
    </div>
);

const StatusBadge = ({ status }) => {
    const map = {
        pending: {
            label: "Pendiente",
            color: "bg-yellow-50 text-yellow-700 border-yellow-200",
            icon: FiClock,
        },
        active: {
            label: "Activa",
            color: "bg-green-50 text-green-700 border-green-200",
            icon: FiCheckCircle,
        },
        rejected: {
            label: "Rechazada",
            color: "bg-red-50 text-red-700 border-red-200",
            icon: FiXCircle,
        },
        inactive: {
            label: "Inactiva",
            color: "bg-gray-50 text-gray-600 border-gray-200",
            icon: FiPauseCircle,
        },
    };
    const s = map[status] ?? map.inactive;
    const Icon = s.icon;
    return (
        <span
            className={`inline-flex items-center gap-1 text-xs font-medium px-2.5 py-1 rounded-full border ${s.color}`}
        >
            <Icon className="text-xs" />
            {s.label}
        </span>
    );
};

// ── Modal (sin cambios) ─────────────────────────────────────────────────────
const Modal = ({ open, onClose, title, children }) => {
    if (!open) return null;
    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <div
                className="absolute inset-0 bg-black/40 backdrop-blur-sm"
                onClick={onClose}
            />
            <div className="relative bg-white rounded-2xl shadow-xl w-full max-w-2xl max-h-[90vh] flex flex-col">
                <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100">
                    <h2 className="font-semibold text-gray-900">{title}</h2>
                    <button
                        onClick={onClose}
                        className="text-gray-400 hover:text-gray-600 transition"
                    >
                        <FiX />
                    </button>
                </div>
                <div className="overflow-y-auto p-6 space-y-5">{children}</div>
            </div>
        </div>
    );
};

// ── FORMULARIO CON STEPPER (¡Aquí está la modificación principal!) ───────────
const PropertyForm = ({ property, amenities = [], onClose }) => {
    const isEdit = !!property;

    const { data, setData, post, put, processing, errors } = useForm({
        name: property?.name ?? "",
        description: property?.description ?? "",
        address: property?.address ?? "",
        district: property?.district ?? "",
        city: property?.city ?? "Lima",
        phone: property?.phone ?? "",
        email: property?.email ?? "",
        website: property?.website ?? "",
        check_in_from: property?.check_in_from ?? "14:00",
        check_out_until: property?.check_out_until ?? "12:00",
        cancellation_policy: property?.cancellation_policy ?? "",
        amenity_ids: property?.amenities?.map((a) => a.id) ?? [],
        min_stay_nights: property?.min_stay_nights ?? 1,
        latitude: property?.latitude ?? "",
        longitude: property?.longitude ?? "",
    });

    // STEPPER
    const [currentStep, setCurrentStep] = useState(1);
    const totalSteps = 5;

    const steps = [
        { title: "Básico" },
        { title: "Amenidades" },
        { title: "Ubicación" },
        { title: "Contacto" },
        { title: "Políticas" },
    ];

    const handleNext = () =>
        setCurrentStep((prev) => Math.min(prev + 1, totalSteps));
    const handlePrev = () => setCurrentStep((prev) => Math.max(prev - 1, 1));

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log("Submitting property data:", data);
        
        if (isEdit) {
            put(route("host.properties.update"), { 
                onSuccess: onClose,
                onError: (err) => {
                    console.error("Update errors:", err);
                    // Force step 1 if there are basic errors, etc could be added here
                }
            });
        } else {
            post(route("host.properties.store"), { 
                onSuccess: onClose,
                onError: (err) => {
                    console.error("Store errors:", err);
                }
            });
        }
    };

    return (
        <form onSubmit={handleSubmit}>
            {/* STEPPER VISUAL */}
            <div className="mb-10">
                <div className="flex">
                    {steps.map((step, index) => {
                        const stepNumber = index + 1;
                        const isActive = stepNumber === currentStep;
                        const isCompleted = stepNumber < currentStep;

                        return (
                            <div
                                key={index}
                                className="flex-1 flex flex-col items-center"
                            >
                                <div className="flex items-center w-full">
                                    <div
                                        className={`w-10 h-10 flex-shrink-0 rounded-2xl flex items-center justify-center text-base font-semibold border-2 transition-all duration-300 ${
                                            isActive
                                                ? "bg-blue-600 border-blue-600 text-white shadow-xl"
                                                : isCompleted
                                                  ? "bg-emerald-500 border-emerald-500 text-white"
                                                  : "bg-white border-gray-300 text-gray-400"
                                        }`}
                                    >
                                        {isCompleted ? (
                                            <FiCheckCircle className="w-6 h-6" />
                                        ) : (
                                            stepNumber
                                        )}
                                    </div>

                                    {index < steps.length - 1 && (
                                        <div
                                            className={`flex-1 h-1 mx-4 rounded transition-colors duration-300 ${
                                                isCompleted
                                                    ? "bg-emerald-500"
                                                    : "bg-gray-200"
                                            }`}
                                        />
                                    )}
                                </div>

                                <div
                                    className={`mt-3 text-xs font-semibold tracking-widest text-center ${
                                        isActive
                                            ? "text-blue-600"
                                            : isCompleted
                                              ? "text-emerald-600"
                                              : "text-gray-400"
                                    }`}
                                >
                                    {step.title}
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>

            {/* CONTENIDO DEL PASO ACTUAL */}
            <div className="min-h-[320px]">
                {currentStep === 1 && (
                    <div className="space-y-5">
                        <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider">
                            Información básica
                        </p>
                        <InputField
                            label="Nombre del hostal"
                            icon={FiHome}
                            value={data.name}
                            onChange={(e) => setData("name", e.target.value)}
                            error={errors.name}
                            placeholder="Hostal El Sol"
                        />
                        <TextAreaField
                            label="Descripción"
                            value={data.description}
                            onChange={(e) =>
                                setData("description", e.target.value)
                            }
                            error={errors.description}
                            placeholder="Describe tu propiedad..."
                        />
                    </div>
                )}

                {currentStep === 2 && (
                    <div className="space-y-5">
                        <div>
                            <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider">
                                Amenidades
                            </p>
                            <p className="text-sm text-gray-500 mt-1">
                                Selecciona las amenidades que ofrece tu hostal
                            </p>
                        </div>
                        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                            {amenities.map((amenity) => {
                                const selected = data.amenity_ids.includes(
                                    amenity.id,
                                );
                                return (
                                    <button
                                        key={amenity.id}
                                        type="button"
                                        onClick={() => {
                                            setData(
                                                "amenity_ids",
                                                selected
                                                    ? data.amenity_ids.filter(
                                                          (id) =>
                                                              id !== amenity.id,
                                                      )
                                                    : [
                                                          ...data.amenity_ids,
                                                          amenity.id,
                                                      ],
                                            );
                                        }}
                                        className={`flex items-center gap-2 px-3 py-2.5 rounded-xl border text-sm transition-all ${
                                            selected
                                                ? "bg-blue-50 border-blue-500 text-blue-700 font-medium shadow-sm"
                                                : "bg-white border-gray-200 text-gray-600 hover:border-gray-300 hover:shadow"
                                        }`}
                                    >
                                        <span
                                            className={`w-2.5 h-2.5 rounded-full shrink-0 ${
                                                selected
                                                    ? "bg-blue-500"
                                                    : "bg-gray-300"
                                            }`}
                                        />
                                        {amenity.name}
                                    </button>
                                );
                            })}
                        </div>
                    </div>
                )}

                {currentStep === 3 && (
                    <div className="space-y-5">
                        <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider">
                            Ubicación
                        </p>
                        <InputField
                            label="Dirección"
                            icon={FiMapPin}
                            value={data.address}
                            onChange={(e) => setData("address", e.target.value)}
                            error={errors.address}
                            placeholder="Av. Principal 123"
                        />
                        <div className="grid grid-cols-2 gap-3">
                            <InputField
                                label="Distrito"
                                value={data.district}
                                onChange={(e) =>
                                    setData("district", e.target.value)
                                }
                                error={errors.district}
                                placeholder="Miraflores"
                            />
                            <InputField
                                label="Ciudad"
                                value={data.city}
                                onChange={(e) =>
                                    setData("city", e.target.value)
                                }
                                error={errors.city}
                                placeholder="Lima"
                            />
                        </div>
                        <div className="grid grid-cols-2 gap-3">
                            <InputField
                                label="Latitud"
                                value={data.latitude}
                                onChange={(e) =>
                                    setData("latitude", e.target.value)
                                }
                                error={errors.latitude}
                                placeholder="-12.0464"
                                type="number"
                                step="any"
                            />
                            <InputField
                                label="Longitud"
                                value={data.longitude}
                                onChange={(e) =>
                                    setData("longitude", e.target.value)
                                }
                                error={errors.longitude}
                                placeholder="-77.0428"
                                type="number"
                                step="any"
                            />
                        </div>

                        {/* Leaflet Map Picker */}
                        <div className="mt-4">
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                Ubicación exacta en el mapa
                            </label>
                            <LocationPicker 
                                lat={data.latitude}
                                lng={data.longitude}
                                onChange={(lat, lng) => {
                                    setData({
                                        ...data,
                                        latitude: lat,
                                        longitude: lng
                                    });
                                }}
                            />
                        </div>
                    </div>
                )}

                {currentStep === 4 && (
                    <div className="space-y-5">
                        <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider">
                            Contacto
                        </p>
                        <div className="grid grid-cols-2 gap-3">
                            <InputField
                                label="Teléfono"
                                icon={FiPhone}
                                value={data.phone}
                                onChange={(e) =>
                                    setData("phone", e.target.value)
                                }
                                error={errors.phone}
                                placeholder="+51 999 999 999"
                            />
                            <InputField
                                label="Correo"
                                icon={FiMail}
                                value={data.email}
                                onChange={(e) =>
                                    setData("email", e.target.value)
                                }
                                error={errors.email}
                                placeholder="hostal@correo.com"
                                type="email"
                            />
                        </div>
                        <InputField
                            label="Sitio web"
                            icon={FiGlobe}
                            value={data.website}
                            onChange={(e) => setData("website", e.target.value)}
                            error={errors.website}
                            placeholder="https://mihostal.com"
                        />
                    </div>
                )}

                {currentStep === 5 && (
                    <div className="space-y-5">
                        <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider">
                            Políticas
                        </p>
                        <div className="grid grid-cols-3 gap-3">
                            <InputField
                                label="Check-in"
                                icon={FiClock}
                                value={data.check_in_from}
                                onChange={(e) =>
                                    setData("check_in_from", e.target.value)
                                }
                                error={errors.check_in_from}
                                type="time"
                            />
                            <InputField
                                label="Check-out"
                                icon={FiClock}
                                value={data.check_out_until}
                                onChange={(e) =>
                                    setData("check_out_until", e.target.value)
                                }
                                error={errors.check_out_until}
                                type="time"
                            />
                            <InputField
                                label="Mín. noches"
                                value={data.min_stay_nights}
                                onChange={(e) =>
                                    setData("min_stay_nights", e.target.value)
                                }
                                error={errors.min_stay_nights}
                                type="number"
                                min="1"
                            />
                        </div>
                        <TextAreaField
                            label="Política de cancelación"
                            value={data.cancellation_policy}
                            onChange={(e) =>
                                setData("cancellation_policy", e.target.value)
                            }
                            error={errors.cancellation_policy}
                            placeholder="Describe tu política de cancelación..."
                        />
                    </div>
                )}
            </div>

            {/* ERRORES GLOBALES */}
            {Object.keys(errors).length > 0 && (
                <div className="mt-6 p-4 bg-red-50 border border-red-200 rounded-2xl flex items-start gap-3 text-red-700 shadow-sm animate-pulse">
                    <FiAlertCircle className="mt-1 shrink-0 text-lg" />
                    <div>
                        <p className="font-bold text-sm">No se pudo guardar la propiedad:</p>
                        <ul className="list-disc list-inside text-xs mt-1 space-y-0.5 opacity-80">
                            {Object.values(errors).map((err, i) => (
                                <li key={i}>{err}</li>
                            ))}
                        </ul>
                    </div>
                </div>
            )}

            {/* NAVEGACIÓN DEL STEPPER */}
            <div className="flex justify-between items-center pt-8 border-t border-gray-100 mt-8">
                <button
                    type="button"
                    onClick={onClose}
                    className="px-5 py-2.5 rounded-xl text-sm font-medium border border-gray-300 text-gray-700 hover:bg-gray-50 transition"
                >
                    Cancelar
                </button>

                <div className="flex gap-3">
                    {currentStep > 1 && (
                        <button
                            type="button"
                            onClick={handlePrev}
                            className="flex items-center gap-2 px-6 py-2.5 rounded-xl text-sm font-medium border border-gray-300 text-gray-700 hover:bg-gray-50 transition"
                        >
                            <FiChevronLeft className="text-lg" />
                            Anterior
                        </button>
                    )}

                    {currentStep < totalSteps ? (
                        <button
                            type="button"
                            onClick={handleNext}
                            className="flex items-center gap-2 px-8 py-2.5 rounded-xl text-sm font-medium bg-blue-600 hover:bg-blue-700 text-white transition"
                        >
                            Siguiente
                            <FiChevronRight className="text-lg" />
                        </button>
                    ) : (
                        <button
                            type="submit"
                            disabled={processing}
                            className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 disabled:opacity-60 text-white px-8 py-2.5 rounded-xl text-sm font-medium transition"
                        >
                            {processing ? (
                                <FiLoader className="animate-spin" />
                            ) : (
                                <FiSave />
                            )}
                            {processing
                                ? "Guardando..."
                                : isEdit
                                  ? "Guardar cambios"
                                  : "Registrar propiedad"}
                        </button>
                    )}
                </div>
            </div>
        </form>
    );
};

// ── Card, EmptyState y Page (solo pequeños cambios) ─────────────────────────
const PropertyCard = ({ property, onEdit }) => (
    <div className="bg-white rounded-xl border border-gray-200 p-5 hover:shadow-md transition">
        {/* ... igual que antes ... */}
        <div className="flex items-start justify-between gap-4">
            <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center shrink-0">
                    <FiHome className="text-blue-500 text-xl" />
                </div>
                <div>
                    <h3 className="font-semibold text-gray-900">
                        {property.name}
                    </h3>
                    <p className="text-sm text-gray-500 flex items-center gap-1 mt-0.5">
                        <FiMapPin className="text-xs" />
                        {property.district}, {property.city}
                    </p>
                    <div className="mt-2">
                        <StatusBadge status={property.status} />
                    </div>
                </div>
            </div>
            <button
                onClick={onEdit}
                className="flex items-center gap-1.5 text-sm text-blue-600 hover:text-blue-700 border border-blue-200 hover:border-blue-300 px-3 py-1.5 rounded-lg transition shrink-0"
            >
                <FiEdit className="text-xs" /> Editar
            </button>
        </div>

        {property.status === "rejected" && property.rejection_reason && (
            <div className="mt-3 flex items-start gap-2 bg-red-50 border border-red-200 rounded-lg px-3 py-2 text-sm text-red-700">
                <FiAlertCircle className="mt-0.5 shrink-0" />
                <span>{property.rejection_reason}</span>
            </div>
        )}

        <div className="mt-4 pt-4 border-t border-gray-100 grid grid-cols-3 gap-3 text-xs text-gray-500">
            <span className="flex items-center gap-1">
                <FiClock />
                Check-in:{" "}
                <b className="text-gray-700">{property.check_in_from}</b>
            </span>
            <span className="flex items-center gap-1">
                <FiClock />
                Check-out:{" "}
                <b className="text-gray-700">{property.check_out_until}</b>
            </span>
            <span className="flex items-center gap-1">
                <FiFileText />
                Mín. {property.min_stay_nights} noche
                {property.min_stay_nights > 1 ? "s" : ""}
            </span>
        </div>
    </div>
);

const EmptyState = ({ onAdd }) => (
    <div className="flex flex-col items-center justify-center py-20 text-center border-2 border-dashed border-gray-200 rounded-2xl">
        <div className="w-14 h-14 bg-blue-50 rounded-full flex items-center justify-center mb-4">
            <FiHome className="text-blue-400 text-2xl" />
        </div>
        <h3 className="font-semibold text-gray-800 mb-1">
            Sin propiedad registrada
        </h3>
        <p className="text-sm text-gray-400 mb-5 max-w-xs">
            Registra tu hostal para que los huéspedes puedan encontrarte y hacer
            reservas.
        </p>
    </div>
);

export default function HostPropiedadesPage() {
    // ←←← AQUÍ SE ARREGLÓ EL PROBLEMA DE LOS AMENITIES
    const { property, amenities = [] } = usePage().props;
    const [modal, setModal] = useState(null);

    return (
        <div className="max-w-3xl mx-auto px-4 py-8">
            {/* Header */}
            <div className="flex items-center justify-between mb-6">
                <div>
                    <h1 className="text-2xl font-bold text-gray-900">
                        Mi propiedad
                    </h1>
                    <p className="text-sm text-gray-500 mt-0.5">
                        Administra tu hostal
                    </p>
                </div>
                {!property && (
                    <button
                        onClick={() => setModal("create")}
                        className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition"
                    >
                        <FiPlus /> Nueva propiedad
                    </button>
                )}
            </div>

            {/* Lista / Empty */}
            {property ? (
                <PropertyCard
                    property={property}
                    onEdit={() => setModal("edit")}
                />
            ) : (
                <EmptyState onAdd={() => setModal("create")} />
            )}

            {/* Modal con stepper */}
            <Modal
                open={modal !== null}
                onClose={() => setModal(null)}
                title={
                    modal === "edit"
                        ? "Editar propiedad"
                        : "Registrar propiedad"
                }
            >
                <PropertyForm
                    property={modal === "edit" ? property : null}
                    amenities={amenities}
                    onClose={() => setModal(null)}
                />
            </Modal>
        </div>
    );
}

HostPropiedadesPage.layout = (page) => (
    <DashboardLayout>{page}</DashboardLayout>
);
