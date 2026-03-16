import React from 'react';
import { MapPin, ExternalLink } from 'lucide-react';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

// Fix for default Leaflet icon not appearing in some environments
import markerIcon from 'leaflet/dist/images/marker-icon.png';
import markerShadow from 'leaflet/dist/images/marker-shadow.png';

const DefaultIcon = L.icon({
    iconUrl: markerIcon,
    shadowUrl: markerShadow,
    iconSize: [25, 41],
    iconAnchor: [12, 41],
});
L.Marker.prototype.options.icon = DefaultIcon;

export const Ubicacion = ({ property }) => {
  const latitude = property?.latitude || -12.0464;
  const longitude = property?.longitude || -77.0428;
  const position = [latitude, longitude];

  const defaultAddress = property?.address || "Avenida principal";
  const defaultCity = property?.location || "Lima, Perú";
  
  // URL para abrir en OpenStreetMap
  const openStreetMapUrl = `https://www.openstreetmap.org/?mlat=${latitude}&mlon=${longitude}#map=16/${latitude}/${longitude}`;

  return (
    <div className="bg-white rounded-lg border border-gray-200 overflow-hidden w-full h-full flex flex-col">
      {/* Mapa interactivo con Leaflet */}
      <div className="relative w-full flex-1 bg-gray-100 min-h-[220px] z-0">
        <MapContainer 
          center={position} 
          zoom={15} 
          style={{ height: '100%', width: '100%' }}
          zoomControl={false}
          scrollWheelZoom={false}
        >
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />
          <Marker position={position}>
            <Popup>
              <div className="text-xs font-semibold">{property?.name || "Ubicación"}</div>
            </Popup>
          </Marker>
        </MapContainer>

        {/* Botón "Ver en el mapa" */}
        <a 
          href={openStreetMapUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="absolute bottom-3 left-1/2 transform -translate-x-1/2 bg-white hover:bg-gray-50 text-blue-600 font-medium text-xs px-3 py-1.5 rounded-lg shadow-lg transition-colors flex items-center gap-2 z-[1000]"
        >
          Ver en OSM
          <ExternalLink className="w-3.5 h-3.5" />
        </a>
      </div>

      {/* Información de ubicación */}
      <div className="p-4">
        <h4 className="text-sm font-semibold text-gray-800 mb-1">
          {defaultCity}
        </h4>
        <p className="text-xs text-gray-600 flex items-center gap-1">
          <MapPin className="w-3 h-3 flex-shrink-0" />
          <span className="truncate">{defaultAddress}</span>
        </p>
      </div>
    </div>
  );
};