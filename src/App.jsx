import React, { useState, useEffect, useCallback } from 'react';
import './styles/globals.css';
import './styles/components.css';
import './App.css';

// Import Components
import Header from './components/Header';
import Footer from './components/Footer';

// Import Pages
import HomeSection from './pages/HomeSection';
import AboutSection from './pages/AboutSection';
import ServicesSection from './pages/ServicesSection';
import ProjectsSection from './pages/ProjectsSection';
import GallerySection from './pages/GallerySection';
import ContactSection from './pages/ContactSection';

// Import Translations
import { content } from './translations';

const App = () => {
    const [currentLang, setCurrentLang] = useState('en');
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [formMessage, setFormMessage] = useState({ text: '', isError: false, visible: false });

    // Translator function
    const t = useCallback((key) => {
        let text = content[currentLang][key] || key;
        // Handle bolding for the welcome message
        if (key === 'welcomeMessage') {
            text = text.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');
        }
        return text;
    }, [currentLang]);

    // Handler for language toggle
    const toggleLang = () => {
        setCurrentLang(prev => prev === 'en' ? 'fr' : 'en');
    };

    // Handler for menu toggle (mobile)
    const toggleMenu = () => {
        setIsMenuOpen(prev => !prev);
    };

    // Handler for smooth scrolling and closing menu
    const handleNavLinkClick = (e, targetId) => {
        e.preventDefault();
        const targetElement = document.getElementById(targetId.substring(1));
        if (targetElement) {
            targetElement.scrollIntoView({ behavior: 'smooth' });
            setIsMenuOpen(false); // Close menu on navigation
        }
    };

    // Handler for form submission (Simulated)
    const handleSubmit = (e) => {
        e.preventDefault();
        
        console.log('Form Submitted:', Object.fromEntries(new FormData(e.target).entries()));
        
        try {
            // Simulate API success
            setFormMessage({ text: t('formSuccess'), isError: false, visible: true });
            e.target.reset(); // Clear form on success
        } catch (error) {
            // Simulate API failure
            setFormMessage({ text: t('formError'), isError: true, visible: true });
        }

        setTimeout(() => {
            setFormMessage(prev => ({ ...prev, visible: false }));
        }, 5000);
    };

    // Effect to update document title and language
    useEffect(() => {
        document.title = t('siteTitle');
        document.documentElement.lang = currentLang;
    }, [currentLang, t]);
    
    return (
        <div className="app" id="app">
            <Header 
                t={t} 
                currentLang={currentLang} 
                toggleLang={toggleLang} 
                isMenuOpen={isMenuOpen} 
                toggleMenu={toggleMenu} 
                handleNavLinkClick={handleNavLinkClick}
            />

            <main className="main-content">
                <HomeSection t={t} handleNavLinkClick={handleNavLinkClick} />
                <AboutSection t={t} />
                <ServicesSection t={t} handleNavLinkClick={handleNavLinkClick} />
                <ProjectsSection t={t} />
                <GallerySection t={t} />
                <ContactSection 
                    t={t} 
                    formMessage={formMessage} 
                    handleSubmit={handleSubmit} 
                />
            </main>

            <Footer t={t} handleNavLinkClick={handleNavLinkClick} />
        </div>
    );
};

export default App;