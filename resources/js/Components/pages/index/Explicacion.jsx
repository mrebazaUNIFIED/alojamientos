import React from 'react';

const CalendarIcon = () => (
  <svg className="w-16 h-16" viewBox="0 0 64 64">
    <rect x="8" y="12" width="48" height="44" rx="4" fill="#E3F2FD"/>
    <rect x="8" y="12" width="48" height="12" rx="4" fill="#1976D2"/>
    <circle cx="20" cy="32" r="6" fill="#FFC107"/>
    <circle cx="32" cy="40" r="6" fill="#4CAF50"/>
    <circle cx="44" cy="32" r="6" fill="#FF9800"/>
    <rect x="16" y="6" width="4" height="10" rx="2" fill="#1976D2"/>
    <rect x="44" y="6" width="4" height="10" rx="2" fill="#1976D2"/>
  </svg>
);

const CommunityIcon = () => (
  <svg className="w-16 h-16" viewBox="0 0 64 64">
    <circle cx="32" cy="24" r="10" fill="#FF6B6B"/>
    <path d="M16 52 C16 38 22 34 32 34 C42 34 48 38 48 52" fill="#FFB74D"/>
    <circle cx="18" cy="26" r="7" fill="#FFA726"/>
    <circle cx="46" cy="26" r="7" fill="#FFA726"/>
    <path d="M8 48 C8 38 11 34 18 34" fill="#FFCC80"/>
    <path d="M56 48 C56 38 53 34 46 34" fill="#FFCC80"/>
    <circle cx="32" cy="24" r="4" fill="#FFF"/>
    <circle cx="18" cy="26" r="3" fill="#FFF"/>
    <circle cx="46" cy="26" r="3" fill="#FFF"/>
  </svg>
);

const GlobeIcon = () => (
  <svg className="w-16 h-16" viewBox="0 0 64 64">
    <circle cx="32" cy="32" r="24" fill="#42A5F5"/>
    <ellipse cx="32" cy="32" rx="10" ry="24" fill="none" stroke="#1976D2" strokeWidth="2"/>
    <line x1="8" y1="32" x2="56" y2="32" stroke="#1976D2" strokeWidth="2"/>
    <line x1="32" y1="8" x2="32" y2="56" stroke="#1976D2" strokeWidth="2"/>
    <circle cx="20" cy="20" r="3" fill="#4CAF50"/>
    <circle cx="44" cy="18" r="4" fill="#8BC34A"/>
    <circle cx="38" cy="44" r="3" fill="#66BB6A"/>
    <circle cx="18" cy="42" r="3" fill="#81C784"/>
    <path d="M32 8 Q40 32 32 56" fill="none" stroke="#90CAF9" strokeWidth="1.5"/>
    <path d="M32 8 Q24 32 32 56" fill="none" stroke="#90CAF9" strokeWidth="1.5"/>
  </svg>
);

const SupportIcon = () => (
  <svg className="w-16 h-16" viewBox="0 0 64 64">
    <circle cx="32" cy="32" r="24" fill="#5C6BC0"/>
    <path d="M20 26 C20 18 26 14 32 14 C38 14 44 18 44 26" fill="none" stroke="#9FA8DA" strokeWidth="3" strokeLinecap="round"/>
    <rect x="28" y="36" width="8" height="14" rx="2" fill="#7986CB"/>
    <circle cx="32" cy="26" r="6" fill="#C5CAE9"/>
    <rect x="16" y="30" width="6" height="10" rx="2" fill="#9FA8DA"/>
    <rect x="42" y="30" width="6" height="10" rx="2" fill="#9FA8DA"/>
    <circle cx="32" cy="26" r="2" fill="#5C6BC0"/>
  </svg>
);

export const Explicacion = () => {
  const features = [
    {
      icon: <CalendarIcon />,
      title: "Reserva ahora, paga en el alojamiento",
      description: "Cancelación GRATIS en la mayoría de las habitaciones"
    },
    {
      icon: <CommunityIcon />,
      title: "Más de 300 millones de comentarios de la comunidad viajera",
      description: "Consigue información fiable de gente que viaja como tú"
    },
    {
      icon: <GlobeIcon />,
      title: "Más de dos millones de alojamientos en todo el mundo",
      description: "Hoteles, hostales, apartamentos y mucho más..."
    },
    {
      icon: <SupportIcon />,
      title: "Atención al cliente de confianza, 24/7",
      description: "Te ayudamos cuando lo necesites"
    }
  ];

  return (
    <div className="w-full py-16 px-4 bg-gradient-to-b from-gray-50 to-white">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-12">
          ¿Por qué UrbanStay?
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <div 
              key={index}
              className="bg-white rounded-xl p-6 shadow-sm hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
            >
              <div className="mb-4 flex justify-center">
                {feature.icon}
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2 text-center">
                {feature.title}
              </h3>
              <p className="text-gray-600 text-sm text-center">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};