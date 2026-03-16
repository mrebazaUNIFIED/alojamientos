import React from 'react';
import { IconButton, InputAdornment, TextField } from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
import SearchIcon from '@mui/icons-material/Search';

const MapHeader = ({ onClose, searchQuery, setSearchQuery }) => {
	return (
		<div className="bg-white border-b shadow-sm z-10">
			<div className="flex items-center justify-between px-4 py-3">
				{/* Botón volver/cerrar */}
				<IconButton
					onClick={onClose}
					className="hover:bg-gray-100"
					size="small"
				>
					<svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
						<path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
					</svg>
				</IconButton>

				
			</div>
		</div>
	);
};

export default MapHeader;