import React, { useState } from "react";
import {
  Autocomplete,
  TextField,
  Popover,
  IconButton,
  Divider,
  InputAdornment,
  Snackbar,
  Alert,
  Grow,
  Zoom,
} from "@mui/material";

import { MdLocationOn } from "react-icons/md";
import { FiCalendar, FiMinus, FiPlus, FiAlertCircle } from "react-icons/fi";
import { FaUserFriends } from "react-icons/fa";

import { router, usePage } from "@inertiajs/react";
import { DateRange } from "react-date-range";
import { es } from "date-fns/locale";

import "react-date-range/dist/styles.css";
import "react-date-range/dist/theme/default.css";

export const Selecction = () => {
  const { filters = {} } = usePage().props;

  const cities = [
    { label: "Lima, Perú" },
    { label: "Miraflores, Lima" },
    { label: "San Isidro, Lima" },
    { label: "Barranco, Lima" },
    { label: "Cusco, Perú" },
    { label: "Arequipa, Perú" },
  ];

  const [selectedCity, setSelectedCity] = useState(
    filters.city ? { label: filters.city } : null
  );

  const [guests, setGuests] = useState(
    filters.guests ? Number(filters.guests) : 1
  );

  const [dateRange, setDateRange] = useState([
    {
      startDate: filters.startDate
        ? new Date(filters.startDate)
        : new Date(),
      endDate: filters.endDate
        ? new Date(filters.endDate)
        : new Date(new Date().setDate(new Date().getDate() + 1)),
      key: "selection",
    },
  ]);

  const [anchorDate, setAnchorDate] = useState(null);
  const [anchorGuests, setAnchorGuests] = useState(null);

  // Estados para validación
  const [errors, setErrors] = useState({
    city: false,
    dates: false,
  });

  const [showSnackbar, setShowSnackbar] = useState(false);
  const [snackbarMessage, setSnackbarMessage] = useState("");

  const handleGuestChange = (operation) => {
    setGuests((prev) => {
      if (operation === "add") return prev + 1;
      if (operation === "remove" && prev > 1) return prev - 1;
      return prev;
    });
  };

  const handleSearch = () => {
    const newErrors = {
      city: !selectedCity,
      dates: !dateRange[0].startDate || !dateRange[0].endDate,
    };

    setErrors(newErrors);

    if (newErrors.city || newErrors.dates) {
      let message = "Por favor completa: ";
      const missing = [];
      if (newErrors.city) missing.push("destino");
      if (newErrors.dates) missing.push("fechas");
      message += missing.join(" y ");

      setSnackbarMessage(message);
      setShowSnackbar(true);
      return;
    }

    router.get(
      route("search.results"),
      {
        city: selectedCity.label,
        startDate: dateRange[0].startDate.toISOString().split("T")[0],
        endDate: dateRange[0].endDate.toISOString().split("T")[0],
        guests: guests,
      },
      {
        preserveScroll: true,
      }
    );
  };

  const formatDateRange = () => {
    const start = dateRange[0].startDate;
    const end = dateRange[0].endDate;
    const sameDay = start.toDateString() === end.toDateString();

    if (sameDay) {
      return start.toLocaleDateString("es-ES", {
        day: "2-digit",
        month: "short",
        year: "numeric",
      });
    }

    return `${start.toLocaleDateString("es-ES", {
      day: "2-digit",
      month: "short",
    })} — ${end.toLocaleDateString("es-ES", {
      day: "2-digit",
      month: "short",
    })}`;
  };

  const getInputStyle = (hasError) => ({
    "& .MuiInput-underline:before": { display: "none" },
    "& .MuiInput-underline:after": { display: "none" },
    "& .MuiInputBase-root": {
      backgroundColor: "transparent",
      color: hasError ? "#dc2626" : "#2A2A2A",
      transition: "all 0.3s ease",
    },
    "& .MuiInputBase-input": {
      cursor: "pointer",
    },
  });

  return (
    <div
      className="relative min-h-[65vh] flex items-center justify-center bg-cover bg-center px-4 py-24"
      style={{ backgroundImage: "url('/assets/banner/lima.jpg')" }}
    >
      <div className="absolute inset-0 bg-gradient-to-b from-brand-primary/40 via-brand-secondary/50 to-brand-primary/80" />

      <div className="relative z-10 w-full max-w-6xl">
        {/* Título con animación */}
        <div className="text-center mb-8 animate-fade-in">
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-4 drop-shadow-2xl">
            Encuentra el alojamiento perfecto en UrbanStay
          </h1>
          <p className="text-xl text-white/90 drop-shadow-lg">
            Hoteles económicos, estancias de lujo y experiencias únicas en todo el Perú
          </p>
        </div>

        {/* Card de búsqueda mejorada */}
        <Grow in={true} timeout={800}>
          <div className="bg-white/95 backdrop-blur-md rounded-3xl shadow-2xl p-8 hover:shadow-3xl transition-all duration-300">
            <div className="flex flex-col md:flex-row items-stretch gap-2">

              {/* Ciudad */}
              <div className="flex-1 relative group">
                <div className={`
                  rounded-2xl p-4 transition-all duration-300
                  ${errors.city
                    ? 'bg-red-50 border-2 border-red-300 animate-shake'
                    : 'bg-brand-softWhite border-2 border-transparent hover:border-brand-gold hover:bg-brand-gold/10'
                  }
                `}>
                  <Autocomplete
                    options={cities}
                    value={selectedCity}
                    onChange={(event, newValue) => {
                      setSelectedCity(newValue);
                      if (newValue) setErrors(prev => ({ ...prev, city: false }));
                    }}
                    renderInput={(params) => (
                      <TextField
                        {...params}
                        placeholder="¿A dónde vas?"
                        variant="standard"
                        sx={getInputStyle(errors.city)}
                        InputProps={{
                          ...params.InputProps,
                          disableUnderline: true,
                          startAdornment: (
                            <InputAdornment position="start">
                              <div className={`
                                p-2 rounded-full transition-all duration-300
                                ${errors.city ? 'bg-red-100' : 'bg-brand-gold/20 group-hover:bg-brand-gold/30'}
                              `}>
                                <MdLocationOn
                                  size={24}
                                  className={errors.city ? 'text-red-600' : 'text-brand-gold'}
                                />
                              </div>
                            </InputAdornment>
                          ),
                        }}
                      />
                    )}
                  />
                  {errors.city && (
                    <Zoom in={errors.city}>
                      <div className="flex items-center gap-2 mt-2 text-red-600 text-sm font-medium">
                        <FiAlertCircle className="animate-pulse" />
                        <span>Selecciona un destino</span>
                      </div>
                    </Zoom>
                  )}
                </div>
              </div>

              <Divider
                orientation="vertical"
                flexItem
                className="hidden md:block my-4"
                sx={{ borderColor: 'rgba(0,0,0,0.08)' }}
              />

              {/* Fechas */}
              <div className="flex-1 relative group">
                <div className={`
                  rounded-2xl p-4 transition-all duration-300 cursor-pointer
                  ${errors.dates
                    ? 'bg-red-50 border-2 border-red-300 animate-shake'
                    : 'bg-brand-softWhite border-2 border-transparent hover:border-brand-goldLight hover:bg-brand-goldLight/10'
                  }
                `}>
                  <TextField
                    onClick={(e) => setAnchorDate(e.currentTarget)}
                    value={formatDateRange()}
                    variant="standard"
                    sx={getInputStyle(errors.dates)}
                    className="w-full"
                    InputProps={{
                      disableUnderline: true,
                      readOnly: true,
                      startAdornment: (
                        <InputAdornment position="start">
                          <div className={`
                            p-2 rounded-full transition-all duration-300
                            ${errors.dates ? 'bg-red-100' : 'bg-brand-goldLight/20 group-hover:bg-brand-goldLight/30'}
                          `}>
                            <FiCalendar
                              size={24}
                              className={errors.dates ? 'text-red-600' : 'text-brand-goldLight'}
                            />
                          </div>
                        </InputAdornment>
                      ),
                    }}
                  />
                  {errors.dates && (
                    <Zoom in={errors.dates}>
                      <div className="flex items-center gap-2 mt-2 text-red-600 text-sm font-medium">
                        <FiAlertCircle className="animate-pulse" />
                        <span>Elige tus fechas</span>
                      </div>
                    </Zoom>
                  )}
                </div>
              </div>

              <Popover
                open={Boolean(anchorDate)}
                anchorEl={anchorDate}
                onClose={() => setAnchorDate(null)}
                TransitionComponent={Grow}
                anchorOrigin={{
                  vertical: 'bottom',
                  horizontal: 'center',
                }}
                transformOrigin={{
                  vertical: 'top',
                  horizontal: 'center',
                }}
                PaperProps={{
                  elevation: 8,
                  sx: {
                    borderRadius: '16px',
                    mt: 2,
                    overflow: 'hidden',
                  }
                }}
              >
                <DateRange
                  editableDateInputs
                  onChange={(item) => {
                    setDateRange([item.selection]);
                    setErrors(prev => ({ ...prev, dates: false }));
                  }}
                  ranges={dateRange}
                  months={2}
                  direction="horizontal"
                  locale={es}
                  minDate={new Date()}
                  rangeColors={['#C9A24D']}
                />
              </Popover>

              <Divider
                orientation="vertical"
                flexItem
                className="hidden md:block my-4"
                sx={{ borderColor: 'rgba(0,0,0,0.08)' }}
              />

              {/* Huéspedes */}
              <div className="flex-1 relative group">
                <div className="bg-brand-softWhite hover:bg-brand-secondary/10 border-2 border-transparent hover:border-brand-secondary rounded-2xl p-4 transition-all duration-300 cursor-pointer">
                  <TextField
                    value={`${guests} persona${guests !== 1 ? "s" : ""}`}
                    onClick={(e) => setAnchorGuests(e.currentTarget)}
                    variant="standard"
                    sx={getInputStyle(false)}
                    className="w-full"
                    InputProps={{
                      disableUnderline: true,
                      readOnly: true,
                      startAdornment: (
                        <InputAdornment position="start">
                          <div className="p-2 rounded-full bg-brand-secondary/20 group-hover:bg-brand-secondary/30 transition-all duration-300">
                            <FaUserFriends size={24} className="text-brand-secondary" />
                          </div>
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
                anchorOrigin={{
                  vertical: 'bottom',
                  horizontal: 'center',
                }}
                transformOrigin={{
                  vertical: 'top',
                  horizontal: 'center',
                }}
                PaperProps={{
                  elevation: 8,
                  sx: {
                    borderRadius: '16px',
                    mt: 2,
                  }
                }}
              >
                <div className="p-8 w-80">
                  <p className="text-brand-darkText font-semibold mb-4 text-center">
                    Número de personas
                  </p>
                  <div className="flex justify-between items-center bg-brand-softWhite rounded-xl p-4">
                    <IconButton
                      onClick={() => handleGuestChange("remove")}
                      disabled={guests <= 1}
                      sx={{
                        bgcolor: guests > 1 ? '#fee2e2' : '#F5F5F5',
                        '&:hover': { bgcolor: guests > 1 ? '#fecaca' : '#F5F5F5' },
                        transition: 'all 0.3s',
                      }}
                    >
                      <FiMinus className={guests > 1 ? 'text-red-600' : 'text-gray-400'} />
                    </IconButton>

                    <div className="text-center">
                      <span className="font-bold text-4xl text-brand-darkText block">
                        {guests}
                      </span>
                      <span className="text-sm text-gray-500">
                        persona{guests !== 1 ? "s" : ""}
                      </span>
                    </div>

                    <IconButton
                      onClick={() => handleGuestChange("add")}
                      sx={{
                        bgcolor: '#E2C17D',
                        '&:hover': { bgcolor: '#C9A24D' },
                        transition: 'all 0.3s',
                      }}
                    >
                      <FiPlus className="text-brand-primary" />
                    </IconButton>
                  </div>
                </div>
              </Popover>

              {/* Botón de búsqueda mejorado */}
              <button
                onClick={handleSearch}
                className="
                  bg-gradient-to-r from-brand-gold to-brand-goldLight 
                  hover:from-brand-goldLight hover:to-brand-gold
                  text-brand-primary font-bold
                  px-10 py-6 rounded-2xl 
                  w-full md:w-auto
                  shadow-lg hover:shadow-2xl
                  transform hover:scale-105 active:scale-95
                  transition-all duration-300
                  flex items-center justify-center gap-3
                  group
                "
              >
                <span className="text-lg">Buscar</span>
                <svg
                  className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                  />
                </svg>
              </button>

            </div>
          </div>
        </Grow>
      </div>

    
      <style jsx>{`
        @keyframes shake {
          0%, 100% { transform: translateX(0); }
          25% { transform: translateX(-8px); }
          75% { transform: translateX(8px); }
        }
        
        .animate-shake {
          animation: shake 0.4s ease-in-out;
        }

        @keyframes fade-in {
          from {
            opacity: 0;
            transform: translateY(-20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .animate-fade-in {
          animation: fade-in 1s ease-out;
        }
      `}</style>
    </div>
  );
};