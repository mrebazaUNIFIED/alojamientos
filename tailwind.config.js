import defaultTheme from 'tailwindcss/defaultTheme';
import forms from '@tailwindcss/forms';

/** @type {import('tailwindcss').Config} */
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
              },
              colors: {
                  brand: {
                      primary: '#0B1F33',
                      secondary: '#132B45',
                      gold: '#C9A24D',
                      goldLight: '#E2C17D',
                      softWhite: '#F5F5F5',
                      darkText: '#2A2A2A',
                  }
              }
          },
      },
  

    plugins: [forms],
};
