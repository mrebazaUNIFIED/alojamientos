import React from "react";

export const Testimonios = () => {
    return (
        <section className="px-6 lg:px-20 py-24 relative">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80%] h-[70%] bg-brand-secondary/5 rounded-[100px] rotate-3 -z-10 pointer-events-none"></div>
            <div className="max-w-7xl mx-auto">
                <div className="flex flex-col items-center mb-16 text-center">
                    <span className="material-symbols-outlined text-brand-secondary text-5xl mb-4">
                        format_quote
                    </span>
                    <h2 className="text-brand-heading text-4xl md:text-5xl font-black max-w-2xl">
                        La experiencia de nuestros clientes nos respalda.
                    </h2>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    <div className="p-8 bg-white rounded-3xl shadow-xl shadow-brand-secondary/5 border border-brand-secondary/5 relative">
                        <div className="flex gap-1 text-orange-400 mb-6">
                            {[...Array(5)].map((_, i) => (
                                <span
                                    key={i}
                                    className="material-symbols-outlined fill-1"
                                >
                                    star
                                </span>
                            ))}
                        </div>
                        <p className="text-lg font-medium text-brand-body mb-8">
                            "El departamento en Miraflores fue impresionante. El
                            servicio de conserjería nos ayudó a reservar en Maido en
                            cuestión de horas, algo que pensábamos que era imposible."
                        </p>
                        <div className="flex items-center gap-4">
                            <div className="w-12 h-12 rounded-full overflow-hidden bg-slate-200">
                                <img
                                    className="w-full h-full object-cover"
                                    alt="Ricardo Huamán"
                                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuC00LRPUGW9uuYG_2zb4cux50YGXdJfwGam2DgDzmbj1C5M9K5g2hLrpo4TNfyktnM2MdZ29GR2WfBcSLCTPISVLGPghL0250chDTEHyHAWqjYyeIowVG6OIP6g36-TmTRJCgA7f3x9tVKLSDoZGN1lp1RwSaAAW08UBt2PmcTpnzvFiNaiWkopmBOScVu-Sl0SOczWjmjsp0ske8JH7eyxZVFhLPY4WwrSWwa5kMGs8BEmvGpfV3swmpJsq3e5PQW4D6TdjXF_"
                                />
                            </div>
                            <div>
                                <p className="font-bold">Ricardo Huamán</p>
                                <p className="text-sm text-slate-500">
                                    Lima, Perú
                                </p>
                            </div>
                        </div>
                    </div>
                    <div className="p-8 bg-brand-secondary text-brand-body rounded-3xl shadow-xl shadow-brand-secondary/20 lg:translate-y-12">
                        <div className="flex gap-1 text-brand-body mb-6">
                            {[...Array(5)].map((_, i) => (
                                <span
                                    key={i}
                                    className="material-symbols-outlined fill-1"
                                >
                                    star
                                </span>
                            ))}
                        </div>
                        <p className="text-lg font-medium mb-8 text-brand-body">
                            "Todo fue perfecto. Desde el recojo en el aeropuerto hasta
                            la clase privada de ceviche. Realmente saben cómo
                            tratar a sus huéspedes como VIPs."
                        </p>
                        <div className="flex items-center gap-4 text-brand-body">
                            <div className="w-12 h-12 rounded-full overflow-hidden bg-white/20">
                                <img
                                    className="w-full h-full object-cover"
                                    alt="Milagros Quispe"
                                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuA8NaypvKBye09SwlOZj5oRPpGmx6OcO2pxKHtQ9--3XlGTt9056EfnBNAiR3u3I51KV0xzHOd6UsnCxUBls6sUePU8_abRHQk3w7C1KKI5fx5KCBbwwEKJBxOZAas4ilBUtBbfcTGlBQRNrUafRDR8G0tRtuGw5ngLHoYh2_WseatudRpalxZ1Y5W3zg7ZzH55Qx17uWNL3AqOBQeCSRhV-H6ZGzNN72RWdWXyXnhRKtdb87Pv7TZP51i19FD7Noi1rqrkWWI-"
                                />
                            </div>
                            <div>
                                <p className="font-bold ">Milagros Quispe</p>
                                <p className="text-sm ">Arequipa, Perú</p>
                            </div>
                        </div>
                    </div>
                    <div className="p-8 bg-white rounded-3xl shadow-xl shadow-brand-primary2/5 border border-brand-primary2/5">
                        <div className="flex gap-1 text-orange-400 mb-6">
                            {[...Array(5)].map((_, i) => (
                                <span
                                    key={i}
                                    className="material-symbols-outlined fill-1"
                                >
                                    star
                                </span>
                            ))}
                        </div>
                        <p className="text-lg font-medium text-slate-800 mb-8">
                            "Hospedarme en Barranco fue lo mejor de mi viaje.
                            El departamento parecía una galería de arte de alta gama.
                            Una calidad excepcional."
                        </p>
                        <div className="flex items-center gap-4">
                            <div className="w-12 h-12 rounded-full overflow-hidden bg-slate-200">
                                <img
                                    className="w-full h-full object-cover"
                                    alt="Juan Carlos Pari"
                                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuCMz-xPFic2e5YHmIEmR5dfvo8OJALh9IpbGjbNqByiF1Yw4t9KbEG9lJVqqbpyVWliE27jY_OZIT_9Uoh1a4ZEGgREwazfRfAVCsHfvwNgofCu2I1LLQOrVJ2uK84-epQkEI1h5h7gFpYy2WvIkL6L6QusiFRgdBBMQT5g3VPO7ltfUDJEzle8hrgQ-AB-NO9JsPeuuh1605sGUQMnL9Tyfy6miA4R45A9wo8_6wGpolQkfnW1enEeMUv3HBaUjogrc0eUbDCQ"
                                />
                            </div>
                            <div>
                                <p className="font-bold">Juan Carlos Pari</p>
                                <p className="text-sm text-slate-500">
                                    Cusco, Perú
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};
