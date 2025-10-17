import React from 'react';
import LucideIcon from '../utils/LucideIcon';
import { navItems } from '../translations';
import './Header.css';

const Header = ({ t, currentLang, toggleLang, isMenuOpen, toggleMenu, handleNavLinkClick }) => (
    <header id="header" className="header">
        <div className="header-container">
            {/* Logo - Far Left */}
            <div className="logo-section">
                <a href="#home" onClick={(e) => handleNavLinkClick(e, '#home')} className="logo">
                    <span className="logo-main">migmeekmod</span>
                    <span className="logo-suffix">LTD</span>
                </a>
            </div>

            {/* Navigation Menu - Center with proper spacing */}
            <nav className="nav-desktop">
                {navItems.map((section) => (
                    <a 
                        key={section}
                        href={`#${section}`}
                        onClick={(e) => handleNavLinkClick(e, `#${section}`)}
                        className={`nav-link ${section === 'contact' ? 'nav-link-contact' : ''}`}
                    >
                        <span className="nav-link-text">
                            {t(`nav${section.charAt(0).toUpperCase() + section.slice(1)}`)}
                        </span>
                        <span className="nav-link-underline"></span>
                    </a>
                ))}
            </nav>
            
            {/* Header Controls - Far Right */}
            <div className="header-controls">
                {/* Language Toggle */}
                <div className="language-section">
                    <button onClick={toggleLang} className="lang-toggle">
                        <span className={`lang-option ${currentLang === 'en' ? 'lang-active' : ''}`}>
                            EN
                        </span>
                        <span className="lang-separator">|</span>
                        <span className={`lang-option ${currentLang === 'fr' ? 'lang-active' : ''}`}>
                            FR
                        </span>
                    </button>
                </div>

                {/* Mobile Menu Toggle */}
                <button onClick={toggleMenu} className="mobile-menu-toggle">
                    <div className={`menu-icon-wrapper ${isMenuOpen ? 'menu-open' : ''}`}>
                        <LucideIcon name={isMenuOpen ? "x" : "menu"} className="menu-icon" />
                    </div>
                </button>
            </div>
        </div>
        
        {/* Mobile Menu */}
        <nav className={`mobile-menu ${isMenuOpen ? 'mobile-menu-open' : 'mobile-menu-closed'}`}>
            <div className="mobile-menu-header">
                <div className="mobile-logo">
                    migmeekmod<span className="logo-suffix">LTD</span>
                </div>
                <button onClick={toggleMenu} className="mobile-close-btn">
                    <LucideIcon name="x" className="close-icon" />
                </button>
            </div>
            
            <div className="mobile-menu-content">
                <div className="mobile-nav-links">
                    {navItems.map(section => (
                        <a 
                            key={section}
                            href={`#${section}`}
                            onClick={(e) => handleNavLinkClick(e, `#${section}`)}
                            className={`mobile-nav-link ${section === 'contact' ? 'mobile-nav-link-contact' : ''}`}
                        >
                            <span className="mobile-nav-icon">
                                <LucideIcon 
                                    name={
                                        section === 'home' ? 'home' :
                                        section === 'services' ? 'sparkles' :
                                        section === 'projects' ? 'image' :
                                        section === 'about' ? 'user' :
                                        section === 'testimonials' ? 'star' :
                                        section === 'contact' ? 'phone' : 'circle'
                                    } 
                                />
                            </span>
                            <span className="mobile-nav-text">
                                {t(`nav${section.charAt(0).toUpperCase() + section.slice(1)}`)}
                            </span>
                        </a>
                    ))}
                </div>
                
                <div className="mobile-menu-footer">
                    <div className="mobile-language-toggle">
                        <button onClick={toggleLang} className="mobile-lang-toggle">
                            <span className={`mobile-lang-option ${currentLang === 'en' ? 'mobile-lang-active' : ''}`}>
                                English
                            </span>
                            <span className="mobile-lang-separator">•</span>
                            <span className={`mobile-lang-option ${currentLang === 'fr' ? 'mobile-lang-active' : ''}`}>
                                Français
                            </span>
                        </button>
                    </div>
                </div>
            </div>
        </nav>
    </header>
);

export default Header;