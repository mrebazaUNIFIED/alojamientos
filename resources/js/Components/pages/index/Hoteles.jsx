import React, { useState, useEffect, useCallback, useRef } from "react";

// ─── Embla-lite: pure-CSS snap scroll (no external dep needed)
// Uses native CSS scroll-snap for the carousel

const serviceIcons = {}; // Optional: keep as empty if not used or removed entirely
const StarRating = ({ count }) => (
    <div className="flex gap-0.5">
        {Array.from({ length: 5 }).map((_, i) => (
            <svg
                key={i}
                viewBox="0 0 24 24"
                className={`w-3.5 h-3.5 ${i < count ? "fill-brand-gold text-brand-gold" : "fill-slate-200 text-slate-200"}`}
            >
                <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
            </svg>
        ))}
    </div>
);

const HotelCard = ({ hotel }) => (
    <div
        onClick={() => window.location.href = `/hotel/${hotel.slug}`}
        className="relative rounded-3xl overflow-hidden cursor-pointer group flex-shrink-0 w-[320px] md:w-[380px] aspect-[4/5] snap-start"
    >
        {/* Background image */}
        <img
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
            src={hotel.image}
            alt={hotel.name}
        />

        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-brand-navy/95 via-brand-navy/40 to-transparent" />

        {/* Badge */}
        {hotel.badge && (
            <div className="absolute top-5 left-5">
                <span className="px-3 py-1 bg-brand-gold text-brand-navy text-[10px] font-black uppercase tracking-widest rounded-full">
                    {hotel.badge}
                </span>
            </div>
        )}

        {/* Rating pill */}
        <div className="absolute top-5 right-5">
            <div className="flex items-center gap-1.5 bg-white/15 backdrop-blur-md px-3 py-1.5 rounded-full border border-white/20">
                <svg
                    viewBox="0 0 24 24"
                    className="w-3.5 h-3.5 fill-brand-gold text-brand-gold"
                >
                    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                </svg>
                <span className="text-white text-xs font-bold">
                    {Number(hotel.avg_rating || 0).toFixed(1)}
                </span>
            </div>
        </div>

        {/* Content bottom */}
        <div className="absolute bottom-0 left-0 right-0 p-6 transform transition-transform duration-500 group-hover:-translate-y-1">
            {/* Stars */}
            <StarRating count={hotel.stars} />

            {/* Name */}
            <h3 className="text-white font-black text-xl mt-2 leading-tight line-clamp-2">
                {hotel.name}
            </h3>

            {/* Location */}
            <div className="flex items-center gap-1.5 mt-1.5">
                <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    className="w-3.5 h-3.5 text-brand-gold flex-shrink-0"
                >
                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                    <circle cx="12" cy="10" r="3" />
                </svg>
                <span className="text-white/70 text-xs">{hotel.location}</span>
            </div>

            {/* Description – revealed on hover */}
            <p className="text-white/75 text-sm mt-3 leading-relaxed line-clamp-2 opacity-0 group-hover:opacity-100 transition-opacity duration-500 max-h-0 group-hover:max-h-20 overflow-hidden">
                {hotel.description}
            </p>

            {/* Price + CTA */}
            <div className="flex items-center justify-between mt-4">
                <div>
                    <span className="text-white/50 text-[10px] uppercase tracking-wider block">
                        desde
                    </span>
                    <span className="text-white font-black text-2xl">
                        S/ {hotel.min_price ? Number(hotel.min_price).toFixed(0) : "---"}
                    </span>
                </div>
                <button
                    onClick={(e) => {
                        e.stopPropagation();
                        window.location.href = `/hotel/${hotel.slug}`;
                    }}
                    className="bg-brand-orange hover:bg-orange-600 text-white font-bold text-xs px-4 py-2.5 rounded-xl transition-colors duration-200 uppercase tracking-wider"
                >
                    Ver hotel
                </button>
            </div>
        </div>
    </div>
);

export const Hoteles = ({ properties = [] }) => {
    const sliderRef = useRef(null);
    const [canScrollLeft, setCanScrollLeft] = useState(false);
    const [canScrollRight, setCanScrollRight] = useState(true);
    const [activeIndex, setActiveIndex] = useState(0);

    const checkScroll = useCallback(() => {
        if (!sliderRef.current || properties.length === 0) return;
        const { scrollLeft, scrollWidth, clientWidth } = sliderRef.current;
        setCanScrollLeft(scrollLeft > 8);
        setCanScrollRight(scrollLeft < scrollWidth - clientWidth - 8);

        const cardWidth = sliderRef.current.children[0]?.offsetWidth + 24 || 404;
        setActiveIndex(Math.round(scrollLeft / cardWidth));
    }, [properties.length]);

    useEffect(() => {
        const el = sliderRef.current;
        if (!el) return;
        el.addEventListener("scroll", checkScroll, { passive: true });
        checkScroll();
        return () => el.removeEventListener("scroll", checkScroll);
    }, [checkScroll, properties]);

    const scroll = (dir) => {
        if (!sliderRef.current) return;
        const cardWidth = sliderRef.current.children[0]?.offsetWidth + 24 || 404;
        sliderRef.current.scrollBy({
            left: dir * cardWidth,
            behavior: "smooth",
        });
    };

    const scrollToIndex = (i) => {
        if (!sliderRef.current) return;
        const cardWidth = sliderRef.current.children[0]?.offsetWidth + 24 || 404;
        sliderRef.current.scrollTo({ left: i * cardWidth, behavior: "smooth" });
    };

    if (properties.length === 0) return null;

    return (
        <section className="px-6 lg:px-20 py-24 bg-white overflow-hidden">
            <style>{`
                .hotel-slider::-webkit-scrollbar { display: none; }
                .hotel-slider { -ms-overflow-style: none; scrollbar-width: none; }
            `}</style>

            <div className="max-w-7xl mx-auto">
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
                    <div className="space-y-3">
                        <span className="inline-flex items-center gap-2 text-brand-orange font-bold text-sm uppercase tracking-widest">
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-4 h-4">
                                <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
                                <polyline points="9 22 9 12 15 12 15 22" />
                            </svg>
                            Hostales destacados cerca de ti
                        </span>
                        <h2 className="text-4xl md:text-5xl font-black text-brand-heading leading-tight">
                            Busca tu hotel ideal
                        </h2>
                        <p className="text-slate-500 text-lg max-w-xl">
                            Reserva habitaciones por horas con precios claros y total privacidad.                        </p>
                    </div>

                    <div className="flex items-center gap-3">
                        <button
                            onClick={() => scroll(-1)}
                            disabled={!canScrollLeft}
                            className={`w-12 h-12 rounded-2xl border-2 flex items-center justify-center transition-all duration-200
                                ${canScrollLeft ? "text-brand-body hover:bg-brand-body border-brand-body hover:text-white" : "border-slate-200 text-slate-300 cursor-not-allowed"}`}
                        >
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="w-5 h-5">
                                <path d="M15 18l-6-6 6-6" />
                            </svg>
                        </button>
                        <button
                            onClick={() => scroll(1)}
                            disabled={!canScrollRight}
                            className={`w-12 h-12 rounded-2xl border-2 flex items-center justify-center transition-all duration-200
                                ${canScrollRight ? "text-brand-body hover:bg-brand-body border-brand-body hover:text-white" : "border-slate-200 text-slate-300 cursor-not-allowed"}`}
                        >
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="w-5 h-5">
                                <path d="M9 18l6-6-6-6" />
                            </svg>
                        </button>
                    </div>
                </div>

                <div
                    ref={sliderRef}
                    className="hotel-slider flex gap-6 overflow-x-auto scroll-smooth pb-4"
                    style={{ scrollSnapType: "x mandatory" }}
                >
                    {properties.map((hotel) => (
                        <HotelCard key={hotel.id} hotel={hotel} />
                    ))}
                </div>

                <div className="flex justify-center gap-2 mt-8">
                    {properties.map((_, i) => (
                        <button
                            key={i}
                            onClick={() => scrollToIndex(i)}
                            className={`rounded-full transition-all duration-300 ${i === activeIndex ? "w-8 h-2 bg-slate-800" : "w-2 h-2 bg-slate-300 hover:bg-slate-400"}`}
                        />
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Hoteles;
