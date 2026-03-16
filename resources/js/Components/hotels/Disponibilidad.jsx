import React, { useRef, useEffect } from "react";
import { BsCalendar3 } from "react-icons/bs";
import { FaUser } from "react-icons/fa";
import { FaChevronDown, FaChevronUp } from "react-icons/fa";
import { FiMinus, FiPlus } from "react-icons/fi";

import useSearchStore from "@/stores/useSearchStore";

const BORDER_YELLOW = "#f0c040";
const BLUE = "#1a73b5";

export const Disponibilidad = ({ onBuscar }) => {
    const {
        guests,
        setGuests,
        dateRange,
        setDateRange,
        formatDateRange,
        errors,
        setErrors,
    } = useSearchStore();

    const [showCalendar, setShowCalendar] = React.useState(false);
    const [showGuests, setShowGuests] = React.useState(false);
    const [selectingCheckIn, setSelectingCheckIn] = React.useState(true);

    const today = new Date();
    const [calYear, setCalYear] = React.useState(today.getFullYear());
    const [calMonth, setCalMonth] = React.useState(today.getMonth());

    const calRef = useRef(null);
    const guestsRef = useRef(null);

    // Cerrar al click fuera
    useEffect(() => {
        const handleClick = (e) => {
            if (calRef.current && !calRef.current.contains(e.target))
                setShowCalendar(false);
            if (guestsRef.current && !guestsRef.current.contains(e.target))
                setShowGuests(false);
        };
        document.addEventListener("mousedown", handleClick);
        return () => document.removeEventListener("mousedown", handleClick);
    }, []);

    // Helpers de calendario
    const daysInMonth = (y, m) => new Date(y, m + 1, 0).getDate();
    const firstDayOfMonth = (y, m) => new Date(y, m, 1).getDay();

    const prevMonth = () => {
        if (calMonth === 0) {
            setCalMonth(11);
            setCalYear(calYear - 1);
        } else setCalMonth(calMonth - 1);
    };
    const nextMonth = () => {
        if (calMonth === 11) {
            setCalMonth(0);
            setCalYear(calYear + 1);
        } else setCalMonth(calMonth + 1);
    };

    const startDate = dateRange[0]?.startDate
        ? new Date(dateRange[0].startDate)
        : null;
    const endDate = dateRange[0]?.endDate
        ? new Date(dateRange[0].endDate)
        : null;

    const handleDayClick = (day) => {
        const clicked = new Date(calYear, calMonth, day);
        if (selectingCheckIn) {
            setDateRange([
                { startDate: clicked, endDate: null, key: "selection" },
            ]);
            setErrors((prev) => ({ ...prev, dates: false }));
            setSelectingCheckIn(false);
        } else {
            if (startDate && clicked <= startDate) {
                setDateRange([
                    { startDate: clicked, endDate: null, key: "selection" },
                ]);
            } else {
                setDateRange([
                    { startDate, endDate: clicked, key: "selection" },
                ]);
                setShowCalendar(false);
                setSelectingCheckIn(true);
            }
        }
    };

    const isInRange = (day) => {
        if (!startDate || !endDate) return false;
        const d = new Date(calYear, calMonth, day);
        return d > startDate && d < endDate;
    };
    const isSelected = (day) => {
        const d = new Date(calYear, calMonth, day);
        return (
            (startDate && d.toDateString() === startDate.toDateString()) ||
            (endDate && d.toDateString() === endDate.toDateString())
        );
    };
    const isToday = (day) =>
        new Date(calYear, calMonth, day).toDateString() ===
        today.toDateString();
    const isPast = (day) => {
        const d = new Date(calYear, calMonth, day);
        d.setHours(0, 0, 0, 0);
        const t = new Date();
        t.setHours(0, 0, 0, 0);
        return d < t;
    };

    const totalDays = daysInMonth(calYear, calMonth);
    const startDay = firstDayOfMonth(calYear, calMonth);
    const cells = Array(startDay)
        .fill(null)
        .concat(Array.from({ length: totalDays }, (_, i) => i + 1));
    while (cells.length % 7 !== 0) cells.push(null);

    const monthNames = [
        "enero",
        "febrero",
        "marzo",
        "abril",
        "mayo",
        "junio",
        "julio",
        "agosto",
        "septiembre",
        "octubre",
        "noviembre",
        "diciembre",
    ];
    const dayNames = ["Do", "Lu", "Ma", "Mi", "Ju", "Vi", "Sá"];

    // Validar y buscar
    const handleBuscar = () => {
        const hasError = !startDate || !endDate;
        setErrors((prev) => ({ ...prev, dates: hasError }));
        if (!hasError) onBuscar?.({ dateRange, guests });
    };

    const hasError = errors.dates;

    return (
        <div className="w-full font-sans">
            <div className="font-bold text-2xl py-5">
                <p>Disponibilidad</p>
            </div>
            <div
                className="flex items-stretch rounded bg-white"
                style={{
                    border: `2px solid ${hasError ? "#ef4444" : BORDER_YELLOW}`,
                    transition: "border-color 0.2s",
                }}
            >
                {/* ── Fechas ── */}
                <div className="relative flex-1" ref={calRef}>
                    <button
                        onClick={() => {
                            setShowCalendar(!showCalendar);
                            setShowGuests(false);
                        }}
                        className="w-full h-full flex items-center gap-3 px-4 py-3 bg-transparent hover:bg-gray-50 transition-colors text-left"
                    >
                        <BsCalendar3
                            style={{
                                fontSize: 18,
                                color: hasError ? "#ef4444" : "#6b7280",
                                flexShrink: 0,
                            }}
                        />
                        <span
                            className={`text-sm ${startDate ? "text-gray-800" : "text-gray-400"}`}
                        >
                            {formatDateRange()}
                        </span>
                        {hasError && (
                            <span className="ml-auto text-xs text-red-500 font-medium whitespace-nowrap">
                                Elige tus fechas
                            </span>
                        )}
                    </button>

                    {/* Calendario desplegable */}
                    {showCalendar && (
                        <div
                            className="absolute top-full left-0 mt-1 bg-white rounded-xl shadow-2xl z-50 p-4 select-none"
                            style={{
                                border: `2px solid ${BORDER_YELLOW}`,
                                minWidth: 300,
                            }}
                        >
                            {/* Header mes */}
                            <div className="flex items-center justify-between mb-2">
                                <button
                                    onClick={prevMonth}
                                    className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-gray-100 text-gray-600 font-bold text-lg"
                                >
                                    ‹
                                </button>
                                <span className="text-sm font-semibold text-gray-800 capitalize">
                                    {monthNames[calMonth]} {calYear}
                                </span>
                                <button
                                    onClick={nextMonth}
                                    className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-gray-100 text-gray-600 font-bold text-lg"
                                >
                                    ›
                                </button>
                            </div>

                            {/* Hint */}
                            <p className="text-xs text-center text-gray-400 mb-3 font-medium">
                                {selectingCheckIn
                                    ? "Selecciona fecha de entrada"
                                    : "Selecciona fecha de salida"}
                            </p>

                            {/* Días de semana */}
                            <div className="grid grid-cols-7 mb-1">
                                {dayNames.map((d) => (
                                    <div
                                        key={d}
                                        className="text-center text-xs font-bold py-1"
                                        style={{ color: BLUE }}
                                    >
                                        {d}
                                    </div>
                                ))}
                            </div>

                            {/* Días */}
                            <div className="grid grid-cols-7 gap-0.5">
                                {cells.map((day, i) => {
                                    if (!day) return <div key={i} />;
                                    const past = isPast(day);
                                    const selected = isSelected(day);
                                    const inRange = isInRange(day);
                                    const todayDay = isToday(day);
                                    return (
                                        <button
                                            key={i}
                                            disabled={past}
                                            onClick={() => handleDayClick(day)}
                                            className={`
                        text-center text-sm py-1.5 rounded-lg transition-all duration-150
                        ${past ? "text-gray-300 cursor-not-allowed" : "hover:bg-yellow-100 cursor-pointer"}
                        ${inRange ? "bg-blue-50 rounded-none" : ""}
                        ${todayDay && !selected ? "font-bold underline decoration-yellow-400" : ""}
                        ${selected ? "text-white font-semibold" : past ? "" : "text-gray-800"}
                      `}
                                            style={
                                                selected
                                                    ? { backgroundColor: BLUE }
                                                    : {}
                                            }
                                        >
                                            {day}
                                        </button>
                                    );
                                })}
                            </div>

                            {/* Botón aplicar */}
                            <div className="flex justify-end mt-3 pt-3 border-t border-gray-100">
                                <button
                                    onClick={() => setShowCalendar(false)}
                                    className="text-sm font-semibold text-white px-4 py-1.5 rounded-lg hover:opacity-90 transition-opacity"
                                    style={{ backgroundColor: BLUE }}
                                >
                                    Aplicar
                                </button>
                            </div>
                        </div>
                    )}
                </div>

                {/* Divider */}
                <div
                    className="w-px self-stretch"
                    style={{ backgroundColor: BORDER_YELLOW }}
                />

                {/* ── Huéspedes ── */}
                <div className="relative" ref={guestsRef}>
                    <button
                        onClick={() => {
                            setShowGuests(!showGuests);
                            setShowCalendar(false);
                        }}
                        className="h-full flex items-center gap-3 px-4 py-3 bg-transparent hover:bg-gray-50 transition-colors"
                    >
                        <FaUser
                            style={{
                                fontSize: 15,
                                color: "#6b7280",
                                flexShrink: 0,
                            }}
                        />
                        <span className="text-sm text-gray-700 whitespace-nowrap">
                            {guests} persona{guests !== 1 ? "s" : ""}
                        </span>
                        {showGuests ? (
                            <FaChevronUp
                                style={{
                                    fontSize: 10,
                                    color: "#9ca3af",
                                    marginLeft: 4,
                                }}
                            />
                        ) : (
                            <FaChevronDown
                                style={{
                                    fontSize: 10,
                                    color: "#9ca3af",
                                    marginLeft: 4,
                                }}
                            />
                        )}
                    </button>

                    {/* Dropdown huéspedes */}
                    {showGuests && (
                        <div
                            className="absolute top-full right-0 mt-1 bg-white rounded-xl shadow-2xl z-50 p-5"
                            style={{
                                border: `2px solid ${BORDER_YELLOW}`,
                                minWidth: 220,
                            }}
                        >
                            <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide text-center mb-4">
                                Personas
                            </p>
                            <div className="flex items-center justify-between bg-gray-50 rounded-xl px-4 py-3">
                                <button
                                    onClick={() =>
                                        setGuests((p) => Math.max(1, p - 1))
                                    }
                                    disabled={guests <= 1}
                                    className="w-8 h-8 rounded-full flex items-center justify-center transition-all duration-200"
                                    style={{
                                        backgroundColor:
                                            guests > 1 ? "#fee2e2" : "#f3f4f6",
                                    }}
                                >
                                    <FiMinus
                                        style={{
                                            color:
                                                guests > 1
                                                    ? "#ef4444"
                                                    : "#d1d5db",
                                            fontSize: 14,
                                        }}
                                    />
                                </button>

                                <div className="text-center">
                                    <span className="font-bold text-3xl text-gray-800 block leading-none">
                                        {guests}
                                    </span>
                                    <span className="text-xs text-gray-400 mt-0.5 block">
                                        persona{guests !== 1 ? "s" : ""}
                                    </span>
                                </div>

                                <button
                                    onClick={() => setGuests((p) => p + 1)}
                                    className="w-8 h-8 rounded-full flex items-center justify-center transition-all duration-200"
                                    style={{ backgroundColor: "#ddeeff" }}
                                >
                                    <FiPlus
                                        style={{ color: BLUE, fontSize: 14 }}
                                    />
                                </button>
                            </div>

                            <button
                                onClick={() => setShowGuests(false)}
                                className="mt-3 w-full text-sm font-semibold text-white py-2 rounded-lg hover:opacity-90 transition-opacity"
                                style={{ backgroundColor: BLUE }}
                            >
                                Aplicar
                            </button>
                        </div>
                    )}
                </div>

                {/* ── Botón Buscar ── */}
                <button
                    onClick={handleBuscar}
                    className=" bg-brand-orange px-6 text-white font-bold text-sm hover:opacity-90 transition-opacity rounded-r"
                    style={{ minWidth: 90 }}
                >
                    Buscar
                </button>
            </div>
        </div>
    );
};

export default Disponibilidad;
