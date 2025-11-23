import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        industrial: {
          900: '#0F172A', // Fondo (Azul Noche)
          800: '#1E293B', // Tarjetas
          700: '#334155', // Bordes metálicos
          500: '#3B82F6', // Azul eléctrico
          100: '#F1F5F9', // Texto claro
        },
        safety: {
          DEFAULT: '#F97316', // Naranja Seguridad
        }
      },
    },
  },
  plugins: [],
};
export default config;