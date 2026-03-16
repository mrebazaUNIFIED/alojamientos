import React, { useState } from 'react';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';

export const ImagesHotels = ({ images }) => {
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  // Imágenes de ejemplo - reemplaza con tus datos reales
  const defaultImages = [
    '/api/placeholder/800/600',
    '/api/placeholder/400/300',
    '/api/placeholder/400/300',
    '/api/placeholder/400/300',
    '/api/placeholder/400/300',
    '/api/placeholder/400/300',
    '/api/placeholder/400/300',
    '/api/placeholder/400/300',
  ];

  const hotelImages = images || defaultImages;

  const openLightbox = (index) => {
    setCurrentImageIndex(index);
    setLightboxOpen(true);
  };

  const closeLightbox = () => {
    setLightboxOpen(false);
  };

  const nextImage = () => {
    setCurrentImageIndex((prev) => 
      prev === hotelImages.length - 1 ? 0 : prev + 1
    );
  };

  const prevImage = () => {
    setCurrentImageIndex((prev) => 
      prev === 0 ? hotelImages.length - 1 : prev - 1
    );
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowRight') nextImage();
    if (e.key === 'ArrowLeft') prevImage();
  };

  React.useEffect(() => {
    if (lightboxOpen) {
      window.addEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'unset';
    };
  }, [lightboxOpen]);

  return (
    <>
      {/* Grid de imágenes */}
      <div className="grid grid-cols-2 gap-2 h-full">
        {/* Imagen principal - ocupa todo el lado izquierdo */}
        <div 
          className="relative overflow-hidden rounded-l-lg cursor-pointer group h-full"
          onClick={() => openLightbox(0)}
        >
          <img
            src={hotelImages[0]}
            alt="Hotel principal"
            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
          />
          <div className="absolute inset-0 bg-black opacity-0 group-hover:opacity-10 transition-opacity duration-300" />
        </div>

        {/* Grid derecho con 4 imágenes */}
        <div className="grid grid-cols-2 gap-2 h-full">
          {/* Segunda imagen */}
          <div 
            className="relative overflow-hidden cursor-pointer group"
            onClick={() => openLightbox(1)}
          >
            <img
              src={hotelImages[1]}
              alt="Hotel imagen 2"
              className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-black opacity-0 group-hover:opacity-10 transition-opacity duration-300" />
          </div>

          {/* Tercera imagen - rounded top right */}
          <div 
            className="relative overflow-hidden rounded-tr-lg cursor-pointer group"
            onClick={() => openLightbox(2)}
          >
            <img
              src={hotelImages[2]}
              alt="Hotel imagen 3"
              className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-black opacity-0 group-hover:opacity-10 transition-opacity duration-300" />
          </div>

          {/* Cuarta imagen */}
          <div 
            className="relative overflow-hidden cursor-pointer group"
            onClick={() => openLightbox(3)}
          >
            <img
              src={hotelImages[3]}
              alt="Hotel imagen 4"
              className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-black opacity-0 group-hover:opacity-10 transition-opacity duration-300" />
          </div>

          {/* Quinta imagen con botón "ver más" - rounded bottom right */}
          <div 
            className="relative overflow-hidden rounded-br-lg cursor-pointer group"
            onClick={() => openLightbox(4)}
          >
            <img
              src={hotelImages[4] || hotelImages[3]}
              alt="Hotel imagen 5"
              className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
            />
            {hotelImages.length > 5 && (
              <div className="absolute inset-0 bg-black bg-opacity-70 flex items-center justify-center">
                <button 
                  className="text-white font-bold text-base hover:text-blue-300 transition-colors"
                  onClick={(e) => {
                    e.stopPropagation();
                    openLightbox(5);
                  }}
                >
                  +{hotelImages.length - 5} fotos más
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Lightbox Modal */}
      {lightboxOpen && (
        <div className="fixed inset-0 z-50 bg-black bg-opacity-95 flex items-center justify-center">
          {/* Botón cerrar */}
          <button
            onClick={closeLightbox}
            className="absolute top-4 right-4 text-white hover:text-gray-300 transition-colors z-50"
          >
            <X size={32} />
          </button>

          {/* Contador de imágenes */}
          <div className="absolute top-4 left-1/2 transform -translate-x-1/2 text-white text-lg font-medium z-50">
            {currentImageIndex + 1} / {hotelImages.length}
          </div>

          {/* Botón anterior */}
          <button
            onClick={prevImage}
            className="absolute left-4 text-white hover:text-gray-300 transition-colors z-50"
          >
            <ChevronLeft size={48} />
          </button>

          {/* Imagen actual */}
          <div className="max-w-6xl max-h-[90vh] flex items-center justify-center px-16">
            <img
              src={hotelImages[currentImageIndex]}
              alt={`Hotel imagen ${currentImageIndex + 1}`}
              className="max-w-full max-h-full object-contain"
            />
          </div>

          {/* Botón siguiente */}
          <button
            onClick={nextImage}
            className="absolute right-4 text-white hover:text-gray-300 transition-colors z-50"
          >
            <ChevronRight size={48} />
          </button>

          {/* Miniaturas en la parte inferior */}
          <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex gap-2 overflow-x-auto max-w-[90vw] px-4">
            {hotelImages.map((image, index) => (
              <button
                key={index}
                onClick={() => setCurrentImageIndex(index)}
                className={`flex-shrink-0 w-20 h-16 overflow-hidden rounded transition-all ${
                  index === currentImageIndex
                    ? 'ring-2 ring-white opacity-100'
                    : 'opacity-50 hover:opacity-75'
                }`}
              >
                <img
                  src={image}
                  alt={`Miniatura ${index + 1}`}
                  className="w-full h-full object-cover"
                />
              </button>
            ))}
          </div>
        </div>
      )}
    </>
  );
};