import React from "react";
import LucideIcon from "@/Components/ui/LucideIcon";

export const ServiciosPopu = ({ property }) => {
    // Si no hay amenidades, no mostrar esta sección
    if (!property?.amenities || property.amenities.length === 0) return null;

    return (
        <div className="max-w-4xl py-6 border-t border-brand-border">
            <h3 className="font-bold text-xl mb-6 text-brand-heading">
                Servicios destacados en {property.name}
            </h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
                {property.amenities.map(amenity => (
                    <div 
                        key={amenity.id} 
                        className="flex items-center gap-3 p-3 rounded-2xl border border-brand-border bg-brand-surface hover:bg-white transition-all group hover:shadow-lg hover:shadow-brand-navy/5"
                    >
                        <div className="w-10 h-10 rounded-xl bg-white border border-brand-border flex items-center justify-center text-brand-sky group-hover:text-brand-orange transition-colors">
                            <LucideIcon name={amenity.icon || 'CheckCircle'} size={20} />
                        </div>
                        <span className="text-sm font-bold text-brand-navy/70 leading-tight">
                            {amenity.name}
                        </span>
                    </div>
                ))}
            </div>
        </div>
    );
};
