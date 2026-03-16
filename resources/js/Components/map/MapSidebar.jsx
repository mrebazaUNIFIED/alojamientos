import React, { useState } from 'react';
import HotelCardMap from './HotelCardMap';

const MapSidebar = ({ hotels, selectedHotel, hoveredHotel, onHotelClick, onHotelHover, filters }) => {
	const [sortBy, setSortBy] = useState('featured');

	return (
		<div className="w-full md:w-96 lg:w-[420px] flex flex-col bg-white border-r overflow-hidden">
			{/* Header con ordenamiento */}
			<div className="p-4 border-b bg-gray-50">
				<div className="flex items-center gap-2 mb-2">
					<svg className="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
						<path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 4h13M3 8h9m-9 4h6m4 0l4-4m0 0l4 4m-4-4v12" />
					</svg>
					<select
						value={sortBy}
						onChange={(e) => setSortBy(e.target.value)}
						className="flex-1 border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
					>
						<option value="featured">Ordenar por: Nuestros destacados</option>
						<option value="price-low">Precio: de menor a mayor</option>
						<option value="price-high">Precio: de mayor a menor</option>
						<option value="rating">Mejor puntuación</option>
						<option value="distance">Distancia del centro</option>
					</select>
				</div>

				{/* Contador de resultados */}
				<p className="text-sm text-gray-600">
					{hotels.length} {hotels.length === 1 ? 'propiedad encontrada' : 'propiedades encontradas'}
				</p>
			</div>

			{/* Lista de hoteles con scroll */}
			<div className="flex-1 overflow-y-auto">
				{hotels.map((hotel) => (
					<HotelCardMap
						key={hotel.id}
						hotel={hotel}
						isSelected={selectedHotel?.id === hotel.id}
						isHovered={hoveredHotel?.id === hotel.id}
						onClick={() => onHotelClick(hotel)}
						onMouseEnter={() => onHotelHover(hotel)}
						onMouseLeave={() => onHotelHover(null)}
					/>
				))}

				{hotels.length === 0 && (
					<div className="p-8 text-center text-gray-500">
						<p>No se encontraron propiedades</p>
					</div>
				)}
			</div>
		</div>
	);
};

export default MapSidebar;