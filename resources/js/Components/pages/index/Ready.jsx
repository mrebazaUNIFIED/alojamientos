import React from "react";

export const Ready = () => {
    return (
        <section className="px-6 lg:px-20 py-24">
            <div className="max-w-7xl mx-auto">
                <div className="relative rounded-3xl bg-brand-secondary overflow-hidden p-12 lg:p-24 text-center">
                    <div className="absolute inset-0 opacity-10">
                        <svg
                            height="100%"
                            width="100%"
                            xmlns="http://www.w3.org/2000/svg"
                        >
                            <defs>
                                <pattern
                                    height="40"
                                    id="circles"
                                    patternUnits="userSpaceOnUse"
                                    width="40"
                                >
                                    <circle
                                        cx="20"
                                        cy="20"
                                        fill="white"
                                        r="1"
                                    ></circle>
                                </pattern>
                            </defs>
                            <rect
                                fill="url(#circles)"
                                height="100%"
                                width="100%"
                            ></rect>
                        </svg>
                    </div>

                    <div className="relative z-10 max-w-2xl mx-auto space-y-8">
                        <h2 className="text-white text-4xl lg:text-6xl font-black text-brand-heading leading-tight">
                            ¿Listo para reservar tu estadía?
                        </h2>
                        <p className="text-brand-surface text-brand-body text-xl font-medium">
                            Más de 15 hoteles a tu servicio para brindarte lo
                            mejor en tu estadía
                        </p>
                        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                            <button
                                onClick={() => document.getElementById('search-section')?.scrollIntoView({ behavior: 'smooth' })}
                                className="w-full sm:w-auto px-10 py-5 bg-brand-orange text-white rounded-2xl font-black text-lg shadow-xl hover:scale-105 transition-transform"
                            >
                                Reserve su estancia ahora
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};
