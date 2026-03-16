import React, { useState, Fragment } from "react";
import { Popover, IconButton, Grow, Zoom } from "@mui/material";
import { MdLocationOn } from "react-icons/md";
import {
    FiCalendar,
    FiMinus,
    FiPlus,
    FiAlertCircle,
    FiSearch,
} from "react-icons/fi";
import { FaUserFriends } from "react-icons/fa";
import { DateRange } from "react-date-range";
import { es } from "date-fns/locale";
import { Combobox, Transition } from "@headlessui/react";

import "react-date-range/dist/styles.css";
import "react-date-range/dist/theme/default.css";

import useSearchStore from "@/stores/useSearchStore";

export const BuscarSearchResults = ({ handleSearch }) => {
    const [query, setQuery] = useState("");

    const {
        cities,
        selectedCity,
        setSelectedCity,
        guests,
        setGuests,
        dateRange,
        setDateRange,
        anchorDate,
        setAnchorDate,
        anchorGuests,
        setAnchorGuests,
        errors,
        setErrors,
        formatDateRange,
    } = useSearchStore();

    // Filtrado de ciudades
    const filteredCities =
        query === ""
            ? cities
            : cities.filter((city) =>
                  city
                      .toLowerCase()
                      .replace(/\s+/g, "")
                      .includes(query.toLowerCase().replace(/\s+/g, "")),
              );

    const handleGuestChange = (operation) => {
        setGuests((prev) => {
            if (operation === "add") return prev + 1;
            if (operation === "remove" && prev > 1) return prev - 1;
            return prev;
        });
    };

    return (
        <div className="sticky top-0 z-50 bg-white rounded-lg border-b border-gray-200 shadow-lg py-3">
            <div className="w-full mx-auto px-4">
                <div className="flex items-center gap-2">
                    {/* Contenedor Principal de la Barra */}
                    <div className="flex flex-1 items-stretch border border-brand-border rounded-xl overflow-visible bg-white shadow-sm">
                        {/* SECCIÓN: CIUDAD (AUTOCOMPLETE) */}
                        <div className="relative flex-1 min-w-0">
                            <div
                                className={`flex items-center gap-2.5 px-4 py-3 h-full rounded-l-xl ${
                                    errors.city
                                        ? "bg-red-50"
                                        : "hover:bg-gray-50"
                                } transition-colors duration-150`}
                            >
                                <MdLocationOn
                                    size={18}
                                    className={
                                        errors.city
                                            ? "text-red-400 shrink-0"
                                            : "text-gray-400 shrink-0"
                                    }
                                />

                                <Combobox
                                    value={selectedCity}
                                    onChange={(city) => {
                                        setSelectedCity(city);
                                        setErrors((prev) => ({
                                            ...prev,
                                            city: false,
                                        }));
                                    }}
                                >
                                    <div className="relative w-full">
                                        <Combobox.Input
                                            className="w-full border-none bg-transparent p-0 text-sm text-gray-900 placeholder-gray-400 focus:ring-0 focus:outline-none"
                                            placeholder="¿En qué distrito buscas?"
                                            displayValue={(city) => city ?? ""}
                                            onChange={(event) =>
                                                setQuery(event.target.value)
                                            }
                                        />

                                        <Transition
                                            as={Fragment}
                                            leave="transition ease-in duration-100"
                                            leaveFrom="opacity-100"
                                            leaveTo="opacity-0"
                                            afterLeave={() => setQuery("")}
                                        >
                                            <Combobox.Options className="absolute left-0 z-[60] mt-4 max-h-60 w-full overflow-auto rounded-xl bg-white py-1 shadow-2xl ring-1 ring-black ring-opacity-5 focus:outline-none text-sm">
                                                {filteredCities.length === 0 &&
                                                query !== "" ? (
                                                    <div className="relative cursor-default select-none py-2 px-4 text-gray-500 italic">
                                                        No se encontraron
                                                        resultados
                                                    </div>
                                                ) : (
                                                    filteredCities.map(
                                                        (city) => (
                                                            <Combobox.Option
                                                                key={city}
                                                                className={({
                                                                    active,
                                                                }) =>
                                                                    `relative cursor-pointer select-none py-2.5 px-4 ${
                                                                        active
                                                                            ? "bg-brand-navy text-white"
                                                                            : "text-gray-900"
                                                                    }`
                                                                }
                                                                value={city}
                                                            >
                                                                {city}
                                                            </Combobox.Option>
                                                        ),
                                                    )
                                                )}
                                            </Combobox.Options>
                                        </Transition>
                                    </div>
                                </Combobox>
                            </div>

                            {errors.city && (
                                <Zoom in={errors.city}>
                                    <div className="absolute left-4 -bottom-5 flex items-center gap-1 text-red-500 text-xs">
                                        <FiAlertCircle size={11} />
                                        <span>Selecciona un destino</span>
                                    </div>
                                </Zoom>
                            )}
                        </div>

                        {/* Divisor */}
                        <div className="w-px bg-brand-sky my-2.5" />

                        {/* SECCIÓN: FECHAS */}
                        <div className="relative flex-1 min-w-0">
                            <div
                                className={`flex items-center gap-2.5 px-4 py-3 h-full cursor-pointer ${
                                    errors.dates
                                        ? "bg-red-50"
                                        : "hover:bg-gray-50"
                                } transition-colors duration-150`}
                                onClick={(e) => setAnchorDate(e.currentTarget)}
                            >
                                <FiCalendar
                                    size={16}
                                    className={
                                        errors.dates
                                            ? "text-red-400 shrink-0"
                                            : "text-gray-400 shrink-0"
                                    }
                                />
                                <span
                                    className={`text-sm truncate ${
                                        !formatDateRange() ||
                                        formatDateRange() === "Agregar fechas"
                                            ? "text-gray-400"
                                            : "text-gray-800"
                                    }`}
                                >
                                    {formatDateRange() || "Agregar fechas"}
                                </span>
                            </div>
                            {errors.dates && (
                                <Zoom in={errors.dates}>
                                    <div className="absolute left-4 -bottom-5 flex items-center gap-1 text-red-500 text-xs">
                                        <FiAlertCircle size={11} />
                                        <span>Elige tus fechas</span>
                                    </div>
                                </Zoom>
                            )}
                        </div>

                        {/* Divisor */}
                        <div className="w-px bg-brand-sky my-2.5" />

                        {/* SECCIÓN: HUÉSPEDES */}
                        <div
                            className="flex items-center gap-2.5 px-4 py-3 cursor-pointer hover:bg-gray-50 transition-colors duration-150 flex-1 min-w-0"
                            onClick={(e) => setAnchorGuests(e.currentTarget)}
                        >
                            <FaUserFriends
                                size={16}
                                className="text-gray-400 shrink-0"
                            />
                            <span className="text-sm text-gray-700 truncate">
                                {guests} adulto{guests !== 1 ? "s" : ""}
                            </span>
                        </div>
                    </div>

                    {/* BOTÓN BUSCAR */}
                    <button
                        onClick={handleSearch}
                        className="flex items-center justify-center gap-2 px-6 py-3 bg-brand-orange hover:bg-orange-600 text-white font-semibold text-sm rounded-xl shadow-sm active:scale-95 transition-all duration-150 whitespace-nowrap"
                    >
                        <FiSearch size={15} />
                        <span>Buscar</span>
                    </button>
                </div>
            </div>

            {/* POPOVER: FECHAS */}
            <Popover
                open={Boolean(anchorDate)}
                anchorEl={anchorDate}
                onClose={() => setAnchorDate(null)}
                TransitionComponent={Grow}
                anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
                transformOrigin={{ vertical: "top", horizontal: "center" }}
                PaperProps={{
                    elevation: 8,
                    sx: { borderRadius: "12px", mt: 1.5, overflow: "hidden" },
                }}
            >
                <DateRange
                    editableDateInputs
                    onChange={(item) => {
                        setDateRange([item.selection]);
                        setErrors((prev) => ({ ...prev, dates: false }));
                    }}
                    ranges={dateRange}
                    months={2}
                    direction="horizontal"
                    locale={es}
                    minDate={new Date()}
                    rangeColors={["#2563eb"]}
                />
            </Popover>

            {/* POPOVER: HUÉSPEDES */}
            <Popover
                open={Boolean(anchorGuests)}
                anchorEl={anchorGuests}
                onClose={() => setAnchorGuests(null)}
                TransitionComponent={Grow}
                anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
                transformOrigin={{ vertical: "top", horizontal: "center" }}
                PaperProps={{
                    elevation: 8,
                    sx: { borderRadius: "12px", mt: 1.5 },
                }}
            >
                <div className="p-6 w-64 text-center">
                    <p className="text-gray-700 font-semibold mb-4 text-sm">
                        Número de personas
                    </p>
                    <div className="flex justify-between items-center bg-gray-50 rounded-xl p-3 border border-gray-100">
                        <IconButton
                            onClick={() => handleGuestChange("remove")}
                            disabled={guests <= 1}
                            size="small"
                        >
                            <FiMinus
                                size={13}
                                className={
                                    guests > 1
                                        ? "text-red-500"
                                        : "text-slate-300"
                                }
                            />
                        </IconButton>

                        <div>
                            <span className="font-bold text-3xl text-gray-800 block leading-none">
                                {guests}
                            </span>
                            <span className="text-xs text-gray-400 mt-0.5 block">
                                persona{guests !== 1 ? "s" : ""}
                            </span>
                        </div>

                        <IconButton
                            onClick={() => handleGuestChange("add")}
                            size="small"
                            sx={{
                                bgcolor: "#2563eb",
                                "&:hover": { bgcolor: "#1d4ed8" },
                            }}
                        >
                            <FiPlus size={13} className="text-white" />
                        </IconButton>
                    </div>
                </div>
            </Popover>
        </div>
    );
};
