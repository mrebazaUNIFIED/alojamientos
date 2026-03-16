import React from 'react';
import { IconButton } from '@mui/material';
import FavoriteBorderIcon from '@mui/icons-material/FavoriteBorder';

const HotelCardMap = ({ hotel, isSelected, isHovered, onClick, onMouseEnter, onMouseLeave }) => {
	const getRatingBadge = (score) => {
		if (!score) return { text: 'Sin calificación', color: 'bg-gray-500' };
		if (score >= 9) return { text: 'Fantástico', color: 'bg-blue-900' };
		if (score >= 8) return { text: 'Muy bien', color: 'bg-blue-700' };
		if (score >= 7) return { text: 'Bien', color: 'bg-blue-600' };
		return { text: 'Agradable', color: 'bg-blue-500' };
	};

	const renderStars = (rating) => {
		if (!rating || rating === 0) return null;
		const stars = [];
		const fullStars = Math.floor(rating);

		for (let i = 0; i < fullStars; i++) {
			stars.push(
				<svg key={i} className="w-3 h-3 fill-current text-yellow-500" viewBox="0 0 24 24">
					<path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
				</svg>
			);
		}
		return stars;
	};

	const ratingBadge = getRatingBadge(hotel.rating);

	return (
		<div
			id={`hotel-${hotel.id}`}
			onClick={onClick}
			onMouseEnter={onMouseEnter}
			onMouseLeave={onMouseLeave}
			className={`
				border-b p-4 cursor-pointer transition-all duration-200
				${isSelected ? 'bg-blue-50 border-l-4 border-l-blue-600' : 'hover:bg-gray-50'}
				${isHovered ? 'bg-blue-50' : ''}
			`}
		>
			<div className="flex gap-3">
				{/* Imagen */}
				<div className="relative flex-shrink-0">
					<img
						src={hotel.image || 'https://via.placeholder.com/120x100?text=Hotel'}
						alt={hotel.name}
						className="w-28 h-24 object-cover rounded"
					/>
					<IconButton
						size="small"
						className="absolute top-1 right-1 bg-white shadow hover:bg-white"
						sx={{
							width: 28,
							height: 28,
							backgroundColor: 'white',
							'&:hover': { backgroundColor: 'white' }
						}}
					>
						<FavoriteBorderIcon sx={{ fontSize: 16 }} />
					</IconButton>
				</div>

				{/* Contenido */}
				<div className="flex-1 min-w-0">
					{/* Título y estrellas */}
					<h3 className="font-semibold text-blue-600 hover:underline text-sm mb-1 truncate">
						{hotel.name}
					</h3>

					{hotel.stars > 0 && (
						<div className="flex items-center gap-0.5 mb-1">
							{renderStars(hotel.stars)}
						</div>
					)}

					{/* Categoría/Tipo */}
					{hotel.category && (
						<div className="flex items-center gap-1 mb-1">
							<span className="inline-block px-2 py-0.5 bg-yellow-100 text-yellow-800 text-xs rounded font-medium">
								{hotel.category}
							</span>
						</div>
					)}

					{/* Ubicación */}
					{hotel.location && (
						<p className="text-xs text-gray-600 mb-1">{hotel.location}</p>
					)}

					{/* Distancia */}
					{hotel.distanceFromCenter && (
						<p className="text-xs text-gray-500 mb-2">
							A {hotel.distanceFromCenter} km de la playa
						</p>
					)}

					{/* Rating y precio */}
					<div className="flex items-center justify-between gap-2">
						{/* Rating */}
						{hotel.rating && (
							<div className="flex items-center gap-1">
								<span className={`${ratingBadge.color} text-white text-xs font-bold px-1.5 py-0.5 rounded`}>
									{hotel.rating.toFixed(1)}
								</span>
								<div className="flex flex-col">
									<span className="text-xs font-medium text-gray-700">
										{ratingBadge.text}
									</span>
									<span className="text-xs text-gray-500">
										{hotel.reviewCount} comentarios
									</span>
								</div>
							</div>
						)}

						{/* Precio */}
						<div className="text-right">
							{hotel.originalPrice && (
								<div className="text-xs text-gray-500 line-through">
									${hotel.originalPrice}
								</div>
							)}
							<div className="text-base font-bold text-gray-900">
								${hotel.price}
							</div>
						</div>
					</div>

					{/* Mensaje adicional */}
					{hotel.distanceFromCenter && (
						<p className="text-xs text-gray-600 mt-1">
							{hotel.distanceFromCenter} Ubicación
						</p>
					)}

					{/* Link "Añade fechas" */}
					<button className="text-xs text-blue-600 hover:underline mt-1">
						Añade fechas para ver los precios
					</button>
				</div>
			</div>
		</div>
	);
};

export default HotelCardMap;