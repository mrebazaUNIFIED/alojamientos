import React, { useState } from 'react';
import { Dialog, IconButton } from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
import MapSidebar from './MapSidebar';
import MapView from './MapView';
import MapHeader from './MapHeader';

const MapModal = ({ open, onClose, hotels, filters }) => {
	const [selectedHotel, setSelectedHotel] = useState(null);
	const [hoveredHotel, setHoveredHotel] = useState(null);
	const [mapCenter, setMapCenter] = useState({ lat: -12.0464, lng: -77.0428 }); // Lima, Perú
	const [searchQuery, setSearchQuery] = useState('');

	const handleHotelClick = (hotel) => {
		setSelectedHotel(hotel);
		setMapCenter({ lat: hotel.latitude, lng: hotel.longitude });
	};

	const handleMarkerClick = (hotel) => {
		setSelectedHotel(hotel);
		// Scroll al hotel en el sidebar
		const element = document.getElementById(`hotel-${hotel.id}`);
		if (element) {
			element.scrollIntoView({ behavior: 'smooth', block: 'center' });
		}
	};

	return (
		<Dialog
			open={open}
			onClose={onClose}
			maxWidth={false}
			fullScreen
			PaperProps={{
				sx: {
					margin: 0,
					maxHeight: '100vh',
					height: '100vh',
				}
			}}
		>
			<div className="flex flex-col h-full bg-white">
				{/* Header */}
				<MapHeader
					onClose={onClose}
					searchQuery={searchQuery}
					setSearchQuery={setSearchQuery}
				/>

				{/* Contenido Principal: Sidebar + Mapa */}
				<div className="flex flex-1 overflow-hidden">
					{/* Sidebar con lista de hoteles */}
					<MapSidebar
						hotels={hotels}
						selectedHotel={selectedHotel}
						hoveredHotel={hoveredHotel}
						onHotelClick={handleHotelClick}
						onHotelHover={setHoveredHotel}
						filters={filters}
					/>

					{/* Vista del Mapa */}
					<MapView
						hotels={hotels}
						selectedHotel={selectedHotel}
						hoveredHotel={hoveredHotel}
						onMarkerClick={handleMarkerClick}
						onMarkerHover={setHoveredHotel}
						mapCenter={mapCenter}
						onClose={onClose}
					/>
				</div>
			</div>
		</Dialog>
	);
};

export default MapModal;