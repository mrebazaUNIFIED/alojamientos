import React from "react";
import {
    Autocomplete,
    TextField,
    Popover,
    IconButton,
    InputAdornment,
    Grow,
    Zoom,
} from "@mui/material";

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

import "react-date-range/dist/styles.css";
import "react-date-range/dist/theme/default.css";

import useSearchStore from "@/stores/useSearchStore";

// Estilos MUI uniformes — texto blanco, sin underline
const inputSx = (hasError) => ({
    "& .MuiInputBase-input": {
        color: hasError ? "#fca5a5" : "rgba(255,255,255,0.95)",
        fontSize: "0.875rem",
        fontWeight: 500,
        "&::placeholder": {
            color: "rgba(255,255,255,0.55)",
            opacity: 1,
        },
    },
    "& .MuiAutocomplete-endAdornment .MuiSvgIcon-root": {
        color: "rgba(255,255,255,0.5)",
    },
});

export const Buscar = ({ handleSearch }) => {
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

    const handleGuestChange = (operation) => {
        setGuests((prev) => {
            if (operation === "add") return prev + 1;
            if (operation === "remove" && prev > 1) return prev - 1;
            return prev;
        });
    };

    return (
        <div className="glass-effect rounded-2xl p-1.5 w-full shadow-2xl flex flex-col md:flex-row items-stretch gap-0">
            {/* ── Ciudad ── */}
            <div className="flex-1 relative group">
                <div
                    className={`
                        rounded-xl px-4 py-3 transition-all duration-200
                        ${
                            errors.city
                                ? "bg-red-500/20 border border-red-400/60"
                                : "border border-transparent hover:bg-white/10"
                        }
                    `}
                >
                    <Autocomplete
                        options={cities}
                        value={selectedCity}
                        onChange={(_, newValue) => {
                            setSelectedCity(newValue);
                            if (newValue)
                                setErrors((p) => ({ ...p, city: false }));
                        }}
                        renderInput={(params) => (
                            <TextField
                                {...params}
                                placeholder="¿En qué distrito buscas?"
                                variant="standard"
                                sx={inputSx(errors.city)}
                                InputProps={{
                                    ...params.InputProps,
                                    disableUnderline: true,
                                    startAdornment: (
                                        <InputAdornment position="start">
                                            <MdLocationOn
                                                size={20}
                                                className={
                                                    errors.city
                                                        ? "text-red-300"
                                                        : "text-brand-cyan"
                                                }
                                            />
                                        </InputAdornment>
                                    ),
                                }}
                            />
                        )}
                    />
                    {errors.city && (
                        <div className="flex items-center gap-1.5 mt-1 text-red-300 text-xs font-medium">
                            <FiAlertCircle size={12} />
                            <span>Selecciona un destino</span>
                        </div>
                    )}
                </div>
            </div>

            {/* Separador */}
            <div className="hidden md:block w-px bg-white/20 my-3" />

            {/* ── Fechas ── */}
            <div className="flex-1 relative group">
                <div
                    className={`
                        rounded-xl px-4 py-3 transition-all duration-200 cursor-pointer
                        ${
                            errors.dates
                                ? "bg-red-500/20 border border-red-400/60"
                                : "border border-transparent hover:bg-white/10"
                        }
                    `}
                >
                    <TextField
                        onClick={(e) => setAnchorDate(e.currentTarget)}
                        value={formatDateRange()}
                        variant="standard"
                        sx={inputSx(errors.dates)}
                        className="w-full"
                        InputProps={{
                            disableUnderline: true,
                            readOnly: true,
                            startAdornment: (
                                <InputAdornment position="start">
                                    <FiCalendar
                                        size={18}
                                        className={
                                            errors.dates
                                                ? "text-red-300"
                                                : "text-brand-cyan"
                                        }
                                    />
                                </InputAdornment>
                            ),
                        }}
                    />
                    {errors.dates && (
                        <div className="flex items-center gap-1.5 mt-1 text-red-300 text-xs font-medium">
                            <FiAlertCircle size={12} />
                            <span>Elige tus fechas</span>
                        </div>
                    )}
                </div>
            </div>

            <Popover
                open={Boolean(anchorDate)}
                anchorEl={anchorDate}
                onClose={() => setAnchorDate(null)}
                TransitionComponent={Grow}
                anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
                transformOrigin={{ vertical: "top", horizontal: "center" }}
                PaperProps={{
                    elevation: 8,
                    sx: { borderRadius: "16px", mt: 2, overflow: "hidden" },
                }}
            >
                <DateRange
                    editableDateInputs
                    onChange={(item) => {
                        setDateRange([item.selection]);
                        setErrors((p) => ({ ...p, dates: false }));
                    }}
                    ranges={dateRange}
                    months={2}
                    direction="horizontal"
                    locale={es}
                    minDate={new Date()}
                    rangeColors={["#F16E22"]}
                />
            </Popover>

            {/* Separador */}
            <div className="hidden md:block w-px bg-white/20 my-3" />

            {/* ── Huéspedes ── */}
            <div className="flex-1 relative group">
                <div className="rounded-xl px-4 py-3 transition-all duration-200 cursor-pointer border border-transparent hover:bg-white/10">
                    <TextField
                        value={`${guests} persona${guests !== 1 ? "s" : ""}`}
                        onClick={(e) => setAnchorGuests(e.currentTarget)}
                        variant="standard"
                        sx={inputSx(false)}
                        className="w-full"
                        InputProps={{
                            disableUnderline: true,
                            readOnly: true,
                            startAdornment: (
                                <InputAdornment position="start">
                                    <FaUserFriends
                                        size={18}
                                        className="text-brand-cyan"
                                    />
                                </InputAdornment>
                            ),
                        }}
                    />
                </div>
            </div>

            <Popover
                open={Boolean(anchorGuests)}
                anchorEl={anchorGuests}
                onClose={() => setAnchorGuests(null)}
                TransitionComponent={Grow}
                anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
                transformOrigin={{ vertical: "top", horizontal: "center" }}
                PaperProps={{
                    elevation: 8,
                    sx: { borderRadius: "16px", mt: 2 },
                }}
            >
                <div className="p-8 w-72">
                    <p className="text-brand-darkText font-semibold mb-5 text-center text-sm uppercase tracking-widest">
                        Número de personas
                    </p>
                    <div className="flex justify-between items-center bg-slate-50 rounded-xl p-4">
                        <IconButton
                            onClick={() => handleGuestChange("remove")}
                            disabled={guests <= 1}
                            sx={{
                                bgcolor: guests > 1 ? "#fee2e2" : "#f1f5f9",
                                "&:hover": {
                                    bgcolor: guests > 1 ? "#fecaca" : "#f1f5f9",
                                },
                                width: 40,
                                height: 40,
                            }}
                        >
                            <FiMinus
                                className={
                                    guests > 1
                                        ? "text-red-500"
                                        : "text-slate-300"
                                }
                            />
                        </IconButton>

                        <div className="text-center">
                            <span className="font-black text-4xl text-brand-primary block leading-none">
                                {guests}
                            </span>
                            <span className="text-xs text-slate-400 mt-1 block">
                                persona{guests !== 1 ? "s" : ""}
                            </span>
                        </div>

                        <IconButton
                            onClick={() => handleGuestChange("add")}
                            sx={{
                                bgcolor: "#C9A24D",
                                "&:hover": { bgcolor: "#b8913c" },
                                width: 40,
                                height: 40,
                            }}
                        >
                            <FiPlus className="text-white" />
                        </IconButton>
                    </div>
                </div>
            </Popover>

            {/* ── Botón Buscar ── */}
            <div className="flex items-center p-1.5">
                <button
                    onClick={handleSearch}
                    className="
                        flex items-center gap-2 justify-center
                        bg-brand-orange 
                        text-white font-bold text-sm
                        px-8 py-3.5 rounded-xl
                        w-full md:w-auto
                        transition-all duration-200
                        hover:shadow-lg hover:shadow-brand-orange/30
                        active:scale-[0.98]
                    "
                >
                    <FiSearch size={16} />
                    <span>Buscar</span>
                </button>
            </div>
        </div>
    );
};
