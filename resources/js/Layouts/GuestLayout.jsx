import ApplicationLogo from "@/Components/ApplicationLogo";
import { Link } from "@inertiajs/react";

export default function Guest({ children }) {
    return (
        <div className="min-h-screen flex">
            {/* Panel izquierdo decorativo — solo desktop */}
            <div className="hidden lg:flex lg:w-1/2 bg-brand-heading relative overflow-hidden flex-col justify-between p-12">
                {/* Patrón decorativo de arcos */}
                <div className="absolute inset-0 pointer-events-none">
                    {[...Array(5)].map((_, i) => (
                        <div
                            key={i}
                            className="absolute border border-brand-gold/20 rounded-full"
                            style={{
                                width: `${(i + 1) * 220}px`,
                                height: `${(i + 1) * 220}px`,
                                bottom: `-${(i + 1) * 60}px`,
                                right: `-${(i + 1) * 60}px`,
                            }}
                        />
                    ))}
                </div>

                {/* Logo */}
                <div className="relative z-10" />

                {/* Texto central */}
                <div className="relative z-10">
                    <h1 className="text-5xl font-bold text-white leading-tight mb-6">
                        Bienvenido <br />
                        <span className="text-brand-gold">de nuevo</span> 👋
                    </h1>
                    <p className="text-brand-surface/70 text-lg leading-relaxed max-w-sm">
                        Encuentra y reserva el alojamiento perfecto para cada
                        viaje con{" "}
                        <span className="text-brand-gold font-semibold">
                            Kova-Go
                        </span>
                        .
                    </p>
                </div>

                {/* Footer */}
                <div className="relative z-10">
                    <p className="text-brand-surface/40 text-sm">
                        © {new Date().getFullYear()} Kova-Go. Todos los derechos
                        reservados.
                    </p>
                </div>
            </div>

            {/* Panel derecho — formulario */}
            <div className="w-full lg:w-1/2 flex flex-col justify-start lg:justify-center items-center bg-brand-softWhite min-h-screen">
                {/* Banner móvil — solo se muestra en móvil */}
                <div className="lg:hidden w-full bg-brand-primary px-6 py-5 flex items-center gap-4 shrink-0">
                    {/* Líneas decorativas */}
                    <div className="flex flex-col gap-1.5 shrink-0">
                        <div className="w-8 h-0.5 bg-brand-gold rounded-full" />
                        <div className="w-5 h-0.5 bg-brand-gold/50 rounded-full" />
                        <div className="w-6 h-0.5 bg-brand-gold/30 rounded-full" />
                    </div>

                    {/* Texto */}
                    <div className="flex-1 min-w-0">
                        <p className="text-xs font-semibold text-brand-gold uppercase tracking-widest mb-0.5">
                            Kova-Go
                        </p>
                        <p className="text-white text-sm font-medium leading-snug">
                            Encuentra tu alojamiento ideal
                        </p>
                    </div>

                    {/* Ícono */}
                    <div className="w-9 h-9 rounded-xl bg-white/10 flex items-center justify-center shrink-0">
                        <svg
                            className="w-5 h-5 text-brand-gold"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={1.5}
                                d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"
                            />
                        </svg>
                    </div>
                </div>

                {/* Contenedor del formulario */}
                <div className="w-full flex-1 flex flex-col justify-center items-center px-5 sm:px-10 py-8 lg:py-12 relative">
                    {/* Botón Volver al inicio */}
                    <Link
                        href="/"
                        className="absolute top-4 right-6 lg:top-8 lg:right-12 flex items-center gap-2 text-sm font-semibold text-brand-body/60 hover:text-brand-secondary transition-colors duration-300 group"
                    >
                        <svg
                            className="w-4 h-4 transition-transform group-hover:-translate-x-1"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M10 19l-7-7m0 0l7-7m-7 7h18"
                            />
                        </svg>
                        Volver al inicio
                    </Link>

                    <div className="w-full max-w-md">
                        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 sm:p-8">
                            {children}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
