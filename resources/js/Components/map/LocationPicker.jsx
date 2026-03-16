import React, { useState, useEffect } from 'react';
import { MapContainer, TileLayer, Marker, useMap, useMapEvents } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { FiSearch, FiMapPin, FiLoader } from 'react-icons/fi';

// Fix for default Leaflet icon
import markerIcon from 'leaflet/dist/images/marker-icon.png';
import markerShadow from 'leaflet/dist/images/marker-shadow.png';

const DefaultIcon = L.icon({
    iconUrl: markerIcon,
    shadowUrl: markerShadow,
    iconSize: [25, 41],
    iconAnchor: [12, 41],
});

// Component to handle map clicks and move the marker
const LocationMarker = ({ position, setPosition }) => {
    useMapEvents({
        click(e) {
            setPosition(e.latlng);
            // This will trigger onChange via internal state change
        },
    });

    return position ? <Marker position={position} icon={DefaultIcon} /> : null;
};

// Component to update map view
const ChangeView = ({ center }) => {
    const map = useMap();
    useEffect(() => {
        if (center) {
            map.setView(center, map.getZoom());
        }
    }, [center, map]);
    return null;
};

export const LocationPicker = ({ lat, lng, onChange }) => {
    const [position, setPosition] = useState(lat && lng ? { lat, lng } : null);
    const [searchQuery, setSearchQuery] = useState('');
    const [isSearching, setIsSearching] = useState(false);
    const [mapCenter, setMapCenter] = useState(lat && lng ? [lat, lng] : [-12.0464, -77.0428]);

    // Update position and center when lat/lng props change (from external source, e.g. initial load)
    useEffect(() => {
        const nLat = parseFloat(lat);
        const nLng = parseFloat(lng);
        
        if (!isNaN(nLat) && !isNaN(nLng)) {
            // Only update if significantly different to avoid jitter or loops
            const currentLat = position?.lat || 0;
            const currentLng = position?.lng || 0;
            
            if (Math.abs(currentLat - nLat) > 0.00001 || Math.abs(currentLng - nLng) > 0.00001) {
                const newPos = { lat: nLat, lng: nLng };
                setPosition(newPos);
                setMapCenter([nLat, nLng]);
            }
        }
    }, [lat, lng]);

    // Simplified handlePositionChange to be called by user actions
    const handlePositionChange = (newPos) => {
        setPosition(newPos);
        setMapCenter([newPos.lat, newPos.lng]);
        onChange(newPos.lat, newPos.lng);
    };

    const handleSearch = async (e) => {
        if (e) e.preventDefault();
        if (!searchQuery.trim()) return;

        setIsSearching(true);
        try {
            const response = await fetch(
                `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(searchQuery)}`
            );
            const data = await response.json();
            if (data && data.length > 0) {
                const { lat: newLat, lon: newLon } = data[0];
                const newPos = { lat: parseFloat(newLat), lng: parseFloat(newLon) };
                handlePositionChange(newPos);
            }
        } catch (error) {
            console.error("Geocoding error:", error);
        } finally {
            setIsSearching(false);
        }
    };

    return (
        <div className="space-y-3">
            {/* Search Bar - Changed from <form> to <div> to avoid nested form error */}
            <div className="relative">
                <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    onKeyDown={(e) => {
                        if (e.key === 'Enter') {
                            e.preventDefault();
                            handleSearch(e);
                        }
                    }}
                    placeholder="Buscar dirección (ej: Miraflores, Lima)..."
                    className="w-full pl-10 pr-24 py-2.5 border border-gray-300 rounded-xl text-sm focus:ring-2 focus:ring-blue-500 transition shadow-sm"
                />
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <FiMapPin className="text-gray-400" />
                </div>
                <button
                    type="button"
                    onClick={handleSearch}
                    disabled={isSearching}
                    className="absolute inset-y-1.5 right-1.5 bg-blue-600 text-white px-4 rounded-lg text-xs font-bold transition hover:bg-blue-700 flex items-center gap-2"
                >
                    {isSearching ? <FiLoader className="animate-spin" /> : <FiSearch />}
                    Buscar
                </button>
            </div>

            {/* Map Container */}
            <div className="h-[250px] w-full rounded-2xl overflow-hidden border border-gray-200 shadow-inner z-0">
                <MapContainer
                    center={mapCenter}
                    zoom={13}
                    style={{ height: '100%', width: '100%' }}
                >
                    <TileLayer
                        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                    />
                    <LocationMarker position={position} setPosition={handlePositionChange} />
                    <ChangeView center={mapCenter} />
                </MapContainer>
            </div>
            <p className="text-[10px] text-gray-500 italic">
                * Haz clic en el mapa para ajustar la ubicación exacta.
            </p>
        </div>
    );
};
