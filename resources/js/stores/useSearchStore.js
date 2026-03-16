// stores/useSearchStore.js
import { create } from 'zustand';
import { persist } from 'zustand/middleware';

const useSearchStore = create(
  persist(
    (set, get) => ({
      // Datos disponibles
      cities: [], // Will be populated from backend
      districts: [],

      // Estado de búsqueda
      selectedCity: "",
      guests: 1,
      dateRange: [
        {
          startDate: new Date(),
          endDate: new Date(new Date().setDate(new Date().getDate() + 1)),
          key: "selection",
        },
      ],

      // Estados de UI (no se persisten)
      anchorDate: null,
      anchorGuests: null,
      errors: {
        city: false,
        dates: false,
      },

      // Acciones
      setSelectedCity: (city) => set({ selectedCity: city }),
      setDistricts: (districts) => set({ districts: districts, cities: districts }),

      setGuests: (guestsOrFn) => set((state) => ({
        guests: typeof guestsOrFn === 'function' ? guestsOrFn(state.guests) : guestsOrFn
      })),

      setDateRange: (range) => set({ dateRange: range }),

      setAnchorDate: (anchor) => set({ anchorDate: anchor }),

      setAnchorGuests: (anchor) => set({ anchorGuests: anchor }),

      setErrors: (errorsOrFn) => set((state) => ({
        errors: typeof errorsOrFn === 'function' ? errorsOrFn(state.errors) : errorsOrFn
      })),

      // Inicializar con filtros existentes
      initializeFromFilters: (filters) => {
        if (!filters) return;

        const updates = {};

        if (filters.city) {
          updates.selectedCity = filters.city;
        }

        if (filters.guests) {
          updates.guests = Number(filters.guests);
        }

        if (filters.startDate && filters.endDate) {
          updates.dateRange = [
            {
              startDate: new Date(filters.startDate),
              endDate: new Date(filters.endDate),
              key: "selection",
            },
          ];
        }

        if (Object.keys(updates).length > 0) {
          set(updates);
        }
      },

      // Reset completo
      reset: () => set({
        selectedCity: null,
        guests: 1,
        dateRange: [
          {
            startDate: new Date(),
            endDate: new Date(new Date().setDate(new Date().getDate() + 1)),
            key: "selection",
          },
        ],
        errors: { city: false, dates: false },
      }),

      // Reset errores
      clearErrors: () => set({ errors: { city: false, dates: false } }),

      // Funciones utilitarias
      formatDateRange: () => {
        const { dateRange } = get();

        // Asegurarse de que las fechas sean objetos Date
        const start = dateRange[0].startDate instanceof Date
          ? dateRange[0].startDate
          : new Date(dateRange[0].startDate);

        const end = dateRange[0].endDate instanceof Date
          ? dateRange[0].endDate
          : new Date(dateRange[0].endDate);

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
      },

      getInputStyle: (hasError) => ({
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
      }),
    }),
    {
      name: 'search-store',
      partialize: (state) => ({
        selectedCity: state.selectedCity,
        guests: state.guests,
        dateRange: state.dateRange,
      }),
      // Hidratar correctamente las fechas desde localStorage
      onRehydrateStorage: () => (state) => {
        if (state && state.dateRange && state.dateRange[0]) {
          state.dateRange[0].startDate = new Date(state.dateRange[0].startDate);
          state.dateRange[0].endDate = new Date(state.dateRange[0].endDate);
        }
      },
    }
  )
);

export default useSearchStore;