import React from "react";
import { Facebook, Twitter, Instagram, LinkedIn } from "@mui/icons-material";

export const Footer = () => {
    const currentYear = new Date().getFullYear();

    const socialMedia = [
        { icon: <Facebook />, href: "#", label: "Facebook" },
        { icon: <Twitter />, href: "#", label: "Twitter" },
        { icon: <Instagram />, href: "#", label: "Instagram" },
        { icon: <LinkedIn />, href: "#", label: "LinkedIn" },
    ];

    return (
        <footer className="bg-gradient-to-br from-brand-surface to-brand-border text-brand-body">
            <div className="max-w-7xl mx-auto px-4 py-12">
                {/* Brand - Centrado */}
                <div className="text-center space-y-4 mb-8">
                    <h3 className="text-3xl font-bold text-brand-orange  ">
                        Kova-Go
                    </h3>
                    <p className="text-brand-softWhite/80 text-sm leading-relaxed max-w-2xl mx-auto">
                        Tu plataforma de confianza para encontrar el alojamiento
                        perfecto en cualquier destino del mundo.
                    </p>
                </div>

                {/* Divider */}
                <div className="border-t border-brand-gold/30 my-8"></div>

                {/* Bottom - Centrado */}
                <div className="flex flex-col items-center space-y-4">
                    <div className="flex flex-wrap justify-center gap-6">
                        <a
                            href="#"
                            className="text-brand-softWhite/70 hover:text-brand-goldLight text-sm transition-colors"
                        >
                            Privacidad
                        </a>
                        <a
                            href="#"
                            className="text-brand-softWhite/70 hover:text-brand-goldLight text-sm transition-colors"
                        >
                            Términos
                        </a>
                    </div>

                    <p className="text-brand-softWhite/70 text-sm">
                        © {currentYear} Kova-Go. Todos los derechos reservados.
                    </p>
                </div>
            </div>
        </footer>
    );
};
