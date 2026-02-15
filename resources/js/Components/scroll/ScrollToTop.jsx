import React, { useState, useEffect } from 'react';
import { KeyboardArrowUp } from '@mui/icons-material';

export const ScrollToTop = () => {
    const [isVisible, setIsVisible] = useState(false);

    // Detectar el scroll
    useEffect(() => {
        const toggleVisibility = () => {
            if (window.pageYOffset > 300) {
                setIsVisible(true);
            } else {
                setIsVisible(false);
            }
        };

        window.addEventListener('scroll', toggleVisibility);

        return () => {
            window.removeEventListener('scroll', toggleVisibility);
        };
    }, []);

    // Función para scroll suave al inicio
    const scrollToTop = () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    };

    return (
        <>
            {isVisible && (
                <button
                    onClick={scrollToTop}
                    className="fixed bottom-8 right-8 bg-brand-gold hover:bg-brand-goldLight text-white p-3 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 z-50 hover:scale-110 group"
                    aria-label="Volver arriba"
                >
                    <KeyboardArrowUp
                        className="group-hover:animate-bounce"
                        sx={{ fontSize: 28 }}
                    />
                </button>
            )}
        </>
    );
};