import React from "react";

const CalendarIcon = () => (
    <svg className="w-16 h-16" viewBox="0 0 64 64">
        <rect x="8" y="12" width="48" height="44" rx="4" fill="#E3F2FD" />
        <rect x="8" y="12" width="48" height="12" rx="4" fill="#1976D2" />
        <circle cx="20" cy="32" r="6" fill="#FFC107" />
        <circle cx="32" cy="40" r="6" fill="#4CAF50" />
        <circle cx="44" cy="32" r="6" fill="#FF9800" />
        <rect x="16" y="6" width="4" height="10" rx="2" fill="#1976D2" />
        <rect x="44" y="6" width="4" height="10" rx="2" fill="#1976D2" />
    </svg>
);

const CommunityIcon = () => (
    <svg className="w-16 h-16" viewBox="0 0 64 64">
        <circle cx="32" cy="24" r="10" fill="#FF6B6B" />
        <path d="M16 52 C16 38 22 34 32 34 C42 34 48 38 48 52" fill="#FFB74D" />
        <circle cx="18" cy="26" r="7" fill="#FFA726" />
        <circle cx="46" cy="26" r="7" fill="#FFA726" />
        <path d="M8 48 C8 38 11 34 18 34" fill="#FFCC80" />
        <path d="M56 48 C56 38 53 34 46 34" fill="#FFCC80" />
        <circle cx="32" cy="24" r="4" fill="#FFF" />
        <circle cx="18" cy="26" r="3" fill="#FFF" />
        <circle cx="46" cy="26" r="3" fill="#FFF" />
    </svg>
);

const GlobeIcon = () => (
    <svg className="w-16 h-16" viewBox="0 0 64 64">
        <circle cx="32" cy="32" r="24" fill="#42A5F5" />
        <ellipse
            cx="32"
            cy="32"
            rx="10"
            ry="24"
            fill="none"
            stroke="#1976D2"
            strokeWidth="2"
        />
        <line x1="8" y1="32" x2="56" y2="32" stroke="#1976D2" strokeWidth="2" />
        <line x1="32" y1="8" x2="32" y2="56" stroke="#1976D2" strokeWidth="2" />
        <circle cx="20" cy="20" r="3" fill="#4CAF50" />
        <circle cx="44" cy="18" r="4" fill="#8BC34A" />
        <circle cx="38" cy="44" r="3" fill="#66BB6A" />
        <circle cx="18" cy="42" r="3" fill="#81C784" />
        <path
            d="M32 8 Q40 32 32 56"
            fill="none"
            stroke="#90CAF9"
            strokeWidth="1.5"
        />
        <path
            d="M32 8 Q24 32 32 56"
            fill="none"
            stroke="#90CAF9"
            strokeWidth="1.5"
        />
    </svg>
);

const SupportIcon = () => (
    <svg className="w-16 h-16" viewBox="0 0 64 64">
        <circle cx="32" cy="32" r="24" fill="#5C6BC0" />
        <path
            d="M20 26 C20 18 26 14 32 14 C38 14 44 18 44 26"
            fill="none"
            stroke="#9FA8DA"
            strokeWidth="3"
            strokeLinecap="round"
        />
        <rect x="28" y="36" width="8" height="14" rx="2" fill="#7986CB" />
        <circle cx="32" cy="26" r="6" fill="#C5CAE9" />
        <rect x="16" y="30" width="6" height="10" rx="2" fill="#9FA8DA" />
        <rect x="42" y="30" width="6" height="10" rx="2" fill="#9FA8DA" />
        <circle cx="32" cy="26" r="2" fill="#5C6BC0" />
    </svg>
);

export const Explicacion = () => {
    const features = [
        {
            icon: <CalendarIcon />,
            title: "Reserva ahora, paga en el alojamiento",
            description: "Sin pagos online. Rápido, fácil y privado. \nCancelación gratuita en la mayoría de las opciones.",
        },
        {
            icon: <CommunityIcon />,
            title: "Más de 300 millones de comentarios de la comunidad viajera",
            description:
                "Consigue información fiable de gente que viaja como tú",
        },
        {
            icon: <GlobeIcon />,
            title: "Más de dos millones de alojamientos en todo el mundo",
            description: "Hoteles, hostales, apartamentos y mucho más...",
        },
        {
            icon: <SupportIcon />,
            title: "Atención al cliente de confianza, 24/7",
            description: "Te ayudamos cuando lo necesites",
        },
    ];

    return (
        <section className="px-6 lg:px-20 py-24 relative overflow-hidden">
            <div className="max-w-7xl mx-auto">
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16">
                    <div className="max-w-xl">
                        <h6 className="text-brand-heading font-bold uppercase tracking-widest text-sm mb-4">
                            Excelencia garantizada
                        </h6>
                        <h2 className="text-4xl md:text-5xl font-black text-brand-heading leading-tight">
                            Encuentra habitaciones por horas cerca de ti
                        </h2>
                    </div>
                    <p className="text-slate-600 max-w-sm text-lg">
                        Reserva en minutos y disfruta con total privacidad.
                    </p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {/* Card 1 */}
                    <div className="group p-8 rounded-3xl bg-white border border-brand-primary2/5 hover:border-brand-primary2/20 hover:shadow-2xl hover:shadow-brand-primary2/10 transition-all duration-500 relative overflow-hidden">
                        <div className="absolute -top-10 -right-10 w-32 h-32 bg-brand-primary2/5 rounded-full group-hover:scale-150 transition-transform duration-700"></div>
                        <div className="w-14 h-14 bg-brand-primary2/10 rounded-2xl flex items-center justify-center mb-6 text-brand-primary2 group-hover:bg-brand-primary2 group-hover:text-brand-orange transition-colors">
                            <span className="material-symbols-outlined text-3xl">
                                workspace_premium
                            </span>
                        </div>
                        <h3 className="text-brand-heading text-xl font-bold mb-3">
                            Reserva ahora, paga en el alojamiento
                        </h3>
                        <p className="text-slate-600 leading-relaxed">
                            Sin pagos online. Rápido, fácil y privado.
                            <span className="text-brand-primary2">Cancelación gratuita en la mayoría de las opciones</span>
                        </p>
                    </div>
                    {/* Card 2 */}
                    <div className="group p-8 rounded-3xl bg-white border border-brand-primary2/5 hover:border-brand-primary2/20 hover:shadow-2xl hover:shadow-brand-primary2/10 transition-all duration-500 relative overflow-hidden">
                        <div className="absolute -top-10 -right-10 w-32 h-32 bg-brand-primary2/5 rounded-full group-hover:scale-150 transition-transform duration-700"></div>
                        <div className="w-14 h-14 bg-brand-primary2/10 rounded-2xl flex items-center justify-center mb-6 text-brand-primary2 group-hover:bg-brand-primary2 group-hover:text-brand-orange transition-colors">
                            <span className="material-symbols-outlined text-3xl">
                                local_activity
                            </span>
                        </div>
                        <h3 className="text-brand-heading text-xl font-bold mb-3">
                            Elige tu habitación antes de llegar
                        </h3>
                        <p className="text-slate-600 leading-relaxed">
                            Mira fotos reales y precios claros, sin sorpresas.
                        </p>
                    </div>
                    {/* Card 3 */}
                    <div className="group p-8 rounded-3xl bg-white border border-brand-primary2/5 hover:border-brand-primary2/20 hover:shadow-2xl hover:shadow-brand-primary2/10 transition-all duration-500 relative overflow-hidden">
                        <div className="absolute -top-10 -right-10 w-32 h-32 bg-brand-primary2/5 rounded-full group-hover:scale-150 transition-transform duration-700"></div>
                        <div className="w-14 h-14 bg-brand-primary2/10 rounded-2xl flex items-center justify-center mb-6 text-brand-primary2 group-hover:bg-brand-primary2 group-hover:text-brand-orange transition-colors">
                            <span className="material-symbols-outlined text-3xl">
                                support_agent
                            </span>
                        </div>
                        <h3 className="text-brand-heading text-xl font-bold mb-3">
                            Privacidad y comodidad garantizada                        </h3>
                        <p className="text-slate-600 leading-relaxed">
                            Espacios pensados para disfrutar sin interrupciones.                        </p>
                    </div>
                </div>
            </div>
            <div className="absolute bottom-0 left-0 w-full h-1/2 opacity-5 pointer-events-none">
                <svg
                    className="w-full h-full text-brand-primary2 fill-current"
                    preserveAspectRatio="none"
                    viewBox="0 0 1000 100"
                >
                    <path d="M0,50 C150,100 350,0 500,50 C650,100 850,0 1000,50 L1000,100 L0,100 Z"></path>
                </svg>
            </div>
        </section>
    );
};
