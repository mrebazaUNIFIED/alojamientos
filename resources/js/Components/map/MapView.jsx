import React, { useState, useEffect } from 'react';
import { MapContainer, TileLayer, useMap } from 'react-leaflet';
import HotelMarker from './HotelMarker';

// Component to handle map center updates safely
const MapRecenter = ({ center, zoom }) => {
    const map = useMap();
    useEffect(() => {
        if (center && (center.lat || center.latitude) && (center.lng || center.longitude)) {
            const lat = Number(center.lat || center.latitude);
            const lng = Number(center.lng || center.longitude);
            if (!isNaN(lat) && !isNaN(lng)) {
                map.setView([lat, lng], zoom || 14, { animate: true });
            }
        }
    }, [center, zoom, map]);
    return null;
};

const MapView = ({ 
    hotels = [], 
    selectedHotel = null, 
    hoveredHotel = null, 
    onMarkerClick = () => {}, 
    onMarkerHover = () => {}, 
    mapCenter,
    onClose = () => {}
}) => {
    const [activeMarker, setActiveMarker] = useState(null);

    const lat = Number(mapCenter?.lat || mapCenter?.latitude || -12.0464);
    const lng = Number(mapCenter?.lng || mapCenter?.longitude || -77.0428);
    const defaultCenter = [isNaN(lat) ? -12.0464 : lat, isNaN(lng) ? -77.0428 : lng];

    const handleMarkerClick = (hotel) => {
        setActiveMarker(hotel.id);
        onMarkerClick(hotel);
    };

    return (
        <div className="flex-1 relative h-full w-full bg-gray-50">
            {/* Cerrar Mapa */}
            <button
                onClick={onClose}
                className="absolute top-4 right-4 z-[1000] flex items-center gap-2 bg-white text-gray-700 px-4 py-2.5 rounded-xl shadow-xl hover:bg-gray-50 transition-all font-bold border border-gray-100"
            >
                <span>Cerrar</span>
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
            </button>

            <MapContainer
                center={defaultCenter}
                zoom={13}
                style={{ height: "100%", width: "100%" }}
                zoomControl={false}
                attributionControl={false}
            >
                <TileLayer
                    url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                />

                <MapRecenter center={mapCenter} />

                {hotels.filter(h => h.latitude && h.longitude).map((hotel) => (
                    <HotelMarker
                        key={hotel.id}
                        hotel={hotel}
                        isSelected={selectedHotel?.id === hotel.id}
                        isHovered={hoveredHotel?.id === hotel.id}
                        onClick={() => handleMarkerClick(hotel)}
                        onMouseOver={() => onMarkerHover(hotel)}
                        onMouseOut={() => onMarkerHover(null)}
                        showInfo={activeMarker === hotel.id}
                    />
                ))}
            </MapContainer>
        </div>
    );
};

export default MapView;