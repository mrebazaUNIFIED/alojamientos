import React from 'react'

export const Descripcion = ({ property }) => {
	return (
		<div className='max-w-4xl text-justify whitespace-pre-line text-gray-700 leading-relaxed font-sans'>
            {property?.description || "No hay una descripción disponible para este alojamiento."}
	    </div>
	)
}
