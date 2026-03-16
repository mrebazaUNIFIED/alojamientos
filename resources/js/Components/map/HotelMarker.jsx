import React, { useMemo } from 'react';
import { Marker, Popup } from 'react-leaflet';
import L from 'leaflet';

const HotelMarker = ({ 
    hotel, 
    isSelected, 
    isHovered, 
    onClick, 
    onMouseOver, 
    onMouseOut,
    showInfo 
}) => {
    // Ensure numbers
    const lat = Number(hotel.latitude);
    const lng = Number(hotel.longitude);
    
    // Skip if invalid coordinates
    if (isNaN(lat) || isNaN(lng)) return null;

    const position = [lat, lng];

    // Create a custom Leaflet icon using L.divIcon to match the brand style
    const customIcon = useMemo(() => {
        const color = isSelected ? '#111827' : isHovered ? '#1e40af' : '#2563eb';
        const scale = isSelected || isHovered ? 1.25 : 1;
        
        return L.divIcon({
            className: 'custom-hotel-marker',
            html: `
                <div style="transform: scale(${scale}); filter: drop-shadow(0 4px 6px rgb(0 0 0 / 0.1));">
                    <svg width="32" height="40" viewBox="0 0 24 30" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M12 0C5.37 0 0 5.37 0 12c0 9 12 18 12 18s12-9 12-18c0-6.63-5.37-12-12-12zm0 16.5c-2.48 0-4.5-2.02-4.5-4.5s2.02-4.5 4.5-4.5 4.5 2.02 4.5 4.5-2.02 4.5-4.5 4.5z" 
                              fill="${color}" stroke="white" stroke-width="1.5"/>
                    </svg>
                </div>
            `,
            iconSize: [32, 40],
            iconAnchor: [16, 40],
            popupAnchor: [0, -40],
        });
    }, [isSelected, isHovered]);

    return (
        <Marker
            position={position}
            icon={customIcon}
            eventHandlers={{
                click: onClick,
                mouseover: onMouseOver,
                mouseout: onMouseOut,
            }}
        >
            {/* Popup (equivalent to InfoWindow) */}
            {showInfo && (
                <Popup 
                    position={position}
                    onClose={() => onClick(null)}
                >
                    <div className="p-0.5 min-w-[220px] max-w-[260px]">
                        <div className="flex gap-3 items-center">
                            <div className="w-20 h-16 shrink-0">
                                <img
                                    src={hotel.image || `https://placehold.co/160x120/f3f4f6/2563eb?text=Hotel`}
                                    alt={hotel.name}
                                    className="w-full h-full object-cover rounded-lg shadow-sm"
                                    onError={(e) => { e.target.src = 'https://placehold.co/160x120/f3f4f6/2563eb?text=Img'; }}
                                />
                            </div>
                            <div className="flex-1 pr-1">
                                <h3 className="font-bold text-xs text-gray-900 mb-0.5 line-clamp-1 leading-tight">
                                    {hotel.name}
                                </h3>
                                {(hotel.avg_rating || hotel.rating) && (
                                    <div className="flex items-center gap-1.5 mb-1">
                                        <div className="flex items-center justify-center bg-brand-orange text-white text-[9px] font-black px-1.5 py-0.5 rounded">
                                            {Number(hotel.avg_rating || hotel.rating || 0).toFixed(1)}
                                        </div>
                                        <span className="text-[9px] text-gray-400 font-medium">
                                            ({hotel.total_reviews || hotel.reviewCount || 0})
                                        </span>
                                    </div>
                                )}
                                <div className="text-sm font-black text-gray-900 flex items-baseline gap-1">
                                    <span className="text-[10px] text-gray-500 font-medium">S/</span>
                                    {hotel.min_price || hotel.price ? Number(hotel.min_price || hotel.price).toFixed(0) : '---'}
                                    <span className="text-[9px] font-medium text-gray-400">/noche</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </Popup>
            )}
        </Marker>
    );
};

export default HotelMarker;