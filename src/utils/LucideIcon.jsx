import React from 'react';
import '../styles/LucideIcon.css';

const LucideIcon = ({ name, className = '' }) => {
    let iconPath;
    const size = 24;

    switch (name) {
        case 'menu': 
            iconPath = "M3 12h18M3 6h18M3 18h18"; 
            break;
        case 'phone': 
            iconPath = "M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-5.6-5.6C3.9 6.84 2.8 4.6 2.02 2.45A2 2 0 0 1 4.07 1.95h3a2 2 0 0 1 2 1.78l.8 5c.07.7.25 1.4.52 2.06l1.4 2.8c.6 1.2 1.7 2.2 2.9 2.8l2.8 1.4c.6.27 1.3.45 2.06.52l5 .8a2 2 0 0 1 1.78 2Z"; 
            break;
        case 'mail': 
            iconPath = "M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2zM22 6l-10 7L2 6"; 
            break;
        case 'map-pin': 
            iconPath = "M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zM12 11a2 2 0 1 0 0-4 2 2 0 0 0 0 4z"; 
            break;
        case 'scissors': 
            iconPath = "M20 7L13 14M14 10l-4 4M6 0l-4-4M10 14L3 7M10 7a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM3 14a3 3 0 1 0 0-6 3 3 0 0 0 0 6zm11 7a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM22 14a3 3 0 1 0 0-6 3 3 0 0 0 0 6z"; 
            break;
        case 'droplets': 
            iconPath = "M7.83 18.25a7.9 7.9 0 0 0 8.35-7.73c0-2.02-1.3-3.9-3.46-5.01-1.36-.7-3.11-1.1-4.9-.7a5.5 5.5 0 0 0-4.4 5.4c0 1.7.92 3.4 2.5 4.3zM12 22v-3.8"; 
            break;
        case 'gem': 
            iconPath = "M6 3l12 18-6-3-6 3zM12 2l-5 5 10 10 5-5z"; 
            break;
        case 'hand-metal': 
            iconPath = "M18 10h-2c0-2.2-1.8-4-4-4-2.2 0-4 1.8-4 4H8M2 12c0-2.2 1.8-4 4-4h2v2H6c-1.1 0-2 .9-2 2v8l-2-2V12zM22 12c0-2.2-1.8-4-4-4h-2v2h2c1.1 0 2 .9 2 2v8l2-2V12zM12 22a2 2 0 0 0 2-2h-4a2 2 0 0 0 2 2z"; 
            break;
        case 'sparkles': 
            iconPath = "M12 2v4M18 6l-2 2M22 12h-4M18 18l-2-2M12 22v-4M6 18l2-2M2 12h4M6 6l2 2"; 
            break;
        case 'calendar-check': 
            iconPath = "M8 2v4M16 2v4M21 4h-2a2 2 0 0 0-2 2v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6a2 2 0 0 0-2-2H3M10 13l2 2 4-4"; 
            break;
        case 'instagram': 
            iconPath = "M18 2h-12c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zm-6 10a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm-4 0a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm8-7h.01"; 
            break;
        case 'facebook': 
            iconPath = "M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"; 
            break;
        case 'send': 
            iconPath = "M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z"; 
            break;
        case 'quote': 
            iconPath = "M10 7a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2zm10 0a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2h-6a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2z"; 
            break;
        default: 
            iconPath = ""; 
            break;
    }

    return (
        <svg 
            xmlns="http://www.w3.org/2000/svg" 
            width={size} 
            height={size} 
            viewBox="0 0 24 24" 
            fill="none" 
            stroke="currentColor" 
            strokeWidth="2" 
            strokeLinecap="round" 
            strokeLinejoin="round" 
            className={`lucide-icon ${className}`}
        >
            {iconPath.split(/(?=[MmLlHhVvCcSsQqTtAaZz])/).map((d, i) => (
                <path key={i} d={d} />
            ))}
        </svg>
    );
};

export default LucideIcon;