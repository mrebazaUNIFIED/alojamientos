import React, { useMemo } from 'react';
import * as icons from 'lucide-react';

/**
 * LucideIcon component for rendering icons dynamically based on their name.
 * 
 * @param {string} name - The name of the icon in PascalCase (e.g., "Wifi") or kebab-case (e.g., "wifi").
 * @param {string} className - Additional CSS classes.
 * @param {number|string} size - The size of the icon.
 * @param {string} color - The color of the icon.
 */
const LucideIcon = ({ name, className = '', size = 20, color = 'currentColor', ...props }) => {
    const IconComponent = useMemo(() => {
        if (!name) return null;

        // Convert kebab-case or snake_case to PascalCase if needed
        // Lucide exports icons in PascalCase (e.g., Wifi, AirVent)
        const formattedName = name
            .split(/[-_ ]+/)
            .map(part => part.charAt(0).toUpperCase() + part.slice(1).toLowerCase())
            .join('');

        const Icon = icons[formattedName];
        
        if (!Icon) {
            console.warn(`Lucide icon "${name}" (formatted as "${formattedName}") not found.`);
            // Fallback icon (HelpCircle is a safe bet for missing items)
            return icons.HelpCircle;
        }

        return Icon;
    }, [name]);

    if (!IconComponent) return null;

    return <IconComponent className={className} size={size} color={color} {...props} />;
};

export default LucideIcon;
