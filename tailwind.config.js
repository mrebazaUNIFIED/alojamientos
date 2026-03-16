// tailwind.config.js
import defaultTheme from 'tailwindcss/defaultTheme';
import forms from '@tailwindcss/forms';

export default {
  content: [
    './vendor/laravel/framework/src/Illuminate/Pagination/resources/views/*.blade.php',
    './storage/framework/views/*.php',
    './resources/views/**/*.blade.php',
    './resources/js/**/*.jsx',
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Figtree', ...defaultTheme.fontFamily.sans],
        "display": ["Inter", "sans-serif"]
      },
      colors: {
        brand: {
          // Colores Principales del Logo
          navy: '#1B365D',   // Azul oscuro principal (sidebar bg)
          orange: '#F16E22',   // Naranja vibrante (acción principal)
          sky: '#4A90E2',   // Azul medio
          cyan: '#89CFF0',   // Azul claro/celeste

          // Alias usados en componentes
          primary: '#1B365D',   // = navy (usado en Sidebar como bg-brand-primary)
          secondary: '#162C4E', // Azul navy un poco más oscuro para tarjetas
          gold: '#C9A24D',   // Dorado (usado en badges / iconos)
          muted: '#2D4A77',   // Para bordes en fondos oscuros

          // Semántica para la App de Alojamiento
          action: '#F16E22',   // Botones de "Reservar"
          heading: '#1B365D',   // Títulos de Hoteles/Depas
          body: '#334155',   // Texto de descripción
          surface: '#F1F5F9',   // Fondos de tarjetas (Cards)
          border: '#E2E8F0',   // Divisores sutiles
        }
      }
    },
  },
  plugins: [forms],
};