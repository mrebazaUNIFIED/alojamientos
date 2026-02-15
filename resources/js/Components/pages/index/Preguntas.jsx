import React, { useState } from 'react';
import { ExpandMore } from '@mui/icons-material';

export const Preguntas = () => {
  const [expandedIndex, setExpandedIndex] = useState(null);

  const faqs = [
    {
      question: "¿Cómo puedo encontrar hoteles económicos en UrbanStay?",
      answer: "Para encontrar hoteles económicos, utiliza nuestros filtros de precio en la página de búsqueda. Puedes ordenar los resultados por precio más bajo y establecer un rango de presupuesto específico. También puedes activar la opción 'Ofertas' para ver las mejores promociones disponibles."
    },
    {
      question: "¿Dónde puedo encontrar ofertas de hoteles en UrbanStay?",
      answer: "Las ofertas de hoteles están disponibles en nuestra sección 'Ofertas' en la página principal. También puedes suscribirte a nuestro boletín para recibir notificaciones sobre promociones exclusivas y descuentos de última hora en tu correo electrónico."
    },
    {
      question: "¿Cuántos hoteles hay en UrbanStay?",
      answer: "UrbanStay cuenta con más de 2 millones de alojamientos en todo el mundo, incluyendo hoteles, hostales, apartamentos, resorts y mucho más. Constantemente añadimos nuevos alojamientos para ofrecerte las mejores opciones en cada destino."
    },
    {
      question: "¿Cómo puedo buscar un hotel en UrbanStay?",
      answer: "Es muy simple: ingresa tu destino en el buscador principal, selecciona las fechas de entrada y salida, indica el número de huéspedes y haz clic en 'Buscar'. Luego podrás filtrar los resultados por precio, valoración, ubicación y servicios."
    },
    {
      question: "¿Cómo puedo encontrar ofertas de última hora de hoteles económicos en UrbanStay?",
      answer: "Activa las notificaciones de ofertas de última hora en tu cuenta. También puedes visitar nuestra sección 'Ofertas de Última Hora' donde publicamos diariamente descuentos especiales. Los mejores precios suelen aparecer entre 24-72 horas antes de la fecha de entrada."
    },
    {
      question: "¿Por qué son de fiar los comentarios sobre hoteles que hay en UrbanStay?",
      answer: "Todos nuestros comentarios provienen de huéspedes verificados que realmente se hospedaron en el alojamiento. Solo pueden dejar una reseña después de completar su estadía, y nuestro sistema verifica automáticamente cada reserva. No permitimos comentarios falsos o de terceros."
    }
  ];

  const toggleAccordion = (index) => {
    setExpandedIndex(expandedIndex === index ? null : index);
  };

  return (
    <div className="w-full py-16 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-0">
          {/* Título a la izquierda - Cubre toda la altura */}
          <div className="lg:col-span-1">
            <div className="bg-gradient-to-br from-brand-primary to-brand-secondary rounded-2xl lg:rounded-r-none shadow-xl p-8 border-4 border-brand-gold h-full flex flex-col justify-center">
              <div className="flex-1 flex flex-col items-center justify-center">
                <h2 className="text-2xl md:text-3xl font-bold text-white text-center leading-tight mb-4">
                  Preguntas frecuentes sobre hoteles en UrbanStay
                </h2>
                <div className="w-16 h-1 bg-brand-gold rounded-full"></div>
              </div>
              <div className="mt-8 pt-6 border-t-2 border-brand-gold/30">
                <p className="text-brand-goldLight text-sm text-center font-medium">
                  ¿Tienes más dudas? Contáctanos 24/7
                </p>
              </div>
            </div>
          </div>

          {/* Acordeón a la derecha */}
          <div className="lg:col-span-2 space-y-4 lg:pl-8">
            {faqs.map((faq, index) => (
              <div
                key={index}
                className="bg-white rounded-xl shadow-md overflow-hidden transition-all duration-300 hover:shadow-xl border-2 border-gray-200 hover:border-brand-gold"
              >
                <button
                  onClick={() => toggleAccordion(index)}
                  className="w-full px-6 py-5 flex items-center justify-between text-left hover:bg-gradient-to-r hover:from-brand-softWhite hover:to-transparent transition-all duration-200"
                >
                  <span className="text-base md:text-lg font-bold text-brand-darkText pr-4">
                    {faq.question}
                  </span>
                  <div className={`bg-brand-gold/20 rounded-full p-1 transition-all duration-300 ${expandedIndex === index ? 'bg-brand-gold' : ''
                    }`}>
                    <ExpandMore
                      className={`transition-all duration-300 flex-shrink-0 ${expandedIndex === index ? 'rotate-180 text-white' : 'text-brand-primary'
                        }`}
                      sx={{ fontSize: 28 }}
                    />
                  </div>
                </button>

                <div
                  className={`overflow-hidden transition-all duration-300 ease-in-out ${expandedIndex === index ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
                    }`}
                >
                  <div className="px-6 pb-6 pt-2">
                    <div className="border-l-4 border-brand-gold pl-4 py-2 bg-brand-softWhite/50 rounded-r-lg">
                      <p className="text-brand-darkText/80 text-sm md:text-base leading-relaxed">
                        {faq.answer}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};