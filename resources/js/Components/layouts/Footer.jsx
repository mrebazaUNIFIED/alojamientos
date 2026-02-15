import React from 'react';
import { Facebook, Twitter, Instagram, LinkedIn, Email, Phone } from '@mui/icons-material';

export const Footer = () => {
  const currentYear = new Date().getFullYear();

  const footerLinks = {
    soporte: [
      { name: 'Centro de ayuda', href: '#' },
      { name: 'Cancelaciones', href: '#' },
      { name: 'Opciones de seguridad', href: '#' },
      { name: 'Contacto', href: '#' }
    ],
    empresa: [
      { name: 'Sobre nosotros', href: '#' },
      { name: 'Carreras', href: '#' },
      { name: 'Prensa', href: '#' },
      { name: 'Blog', href: '#' }
    ],
    socios: [
      { name: 'Anuncia tu propiedad', href: '#' },
      { name: 'Centro de socios', href: '#' },
      { name: 'Programa de afiliados', href: '#' },
      { name: 'Extranet', href: '#' }
    ]
  };

  const socialMedia = [
    { icon: <Facebook />, href: '#', label: 'Facebook' },
    { icon: <Twitter />, href: '#', label: 'Twitter' },
    { icon: <Instagram />, href: '#', label: 'Instagram' },
    { icon: <LinkedIn />, href: '#', label: 'LinkedIn' }
  ];

  return (
    <footer className="bg-gradient-to-br from-brand-primary to-brand-secondary text-white">
      <div className="max-w-7xl mx-auto px-4 py-12">

        {/* Main Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">

          {/* Brand */}
          <div className="space-y-4">
            <h3 className="text-2xl font-bold text-brand-gold">UrbanStay</h3>
            <p className="text-brand-softWhite/80 text-sm leading-relaxed">
              Tu plataforma de confianza para encontrar el alojamiento perfecto en cualquier destino del mundo.
            </p>

          
          </div>

          {/* Soporte */}
          <div>
            <h4 className="text-lg font-semibold text-brand-gold mb-4">Soporte</h4>
            <ul className="space-y-2">
              {footerLinks.soporte.map((link, index) => (
                <li key={index}>
                  <a
                    href={link.href}
                    className="text-brand-softWhite/80 hover:text-brand-goldLight transition-colors duration-200 text-sm"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Empresa */}
          <div>
            <h4 className="text-lg font-semibold text-brand-gold mb-4">Empresa</h4>
            <ul className="space-y-2">
              {footerLinks.empresa.map((link, index) => (
                <li key={index}>
                  <a
                    href={link.href}
                    className="text-brand-softWhite/80 hover:text-brand-goldLight transition-colors duration-200 text-sm"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Socios */}
          <div>
            <h4 className="text-lg font-semibold text-brand-gold mb-4">Socios</h4>
            <ul className="space-y-2">
              {footerLinks.socios.map((link, index) => (
                <li key={index}>
                  <a
                    href={link.href}
                    className="text-brand-softWhite/80 hover:text-brand-goldLight transition-colors duration-200 text-sm"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

        </div>

       

        {/* Divider */}
        <div className="border-t border-brand-gold/30 my-8"></div>

        {/* Bottom */}
        <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
          <p className="text-brand-softWhite/70 text-sm">
            © {currentYear} UrbanStay. Todos los derechos reservados.
          </p>

          <div className="flex flex-wrap justify-center gap-6">
            <a href="#" className="text-brand-softWhite/70 hover:text-brand-goldLight text-sm transition-colors">
              Privacidad
            </a>
            <a href="#" className="text-brand-softWhite/70 hover:text-brand-goldLight text-sm transition-colors">
              Términos
            </a>
          </div>
        </div>

      </div>
    </footer>
  );
};
