import React from 'react';
import { heroStyle } from '../translations';
import './HomeSection.css';

const HomeSection = ({ t, handleNavLinkClick }) => (
    <>
        {/* Hero Section with Black Beauty Theme */}
        <section id="home" className="hero-section" style={heroStyle}>
            <div className="hero-background">
                <img 
                    src="https://images.unsplash.com/photo-1595475884562-073c30d45670?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2069&q=80"
                    alt="Elegant black beauty transformation"
                    className="hero-image"
                />
                <div className="hero-image-overlay"></div>
            </div>
            
            <div className="hero-content">
                <div className="hero-text">
                    <div className="hero-badge">
                        {t('heroBadge') || 'Premium Beauty Services'}
                    </div>
                    <h1 className="hero-title">
                        Elevate Your <span className="hero-highlight">Natural Beauty</span> With Expert Care
                    </h1>
                    <p className="hero-subtitle">
                        Discover our exclusive range of luxury beauty treatments tailored for women of color. 
                        From flawless makeup to premium hair services, we celebrate your unique beauty.
                    </p>
                    
                    <div className="hero-features">
                        <div className="feature">
                            <div className="feature-icon">✨</div>
                            <span>Professional Wig Installation</span>
                        </div>
                        <div className="feature">
                            <div className="feature-icon">💄</div>
                            <span>Flawless Makeup for Melanin Skin</span>
                        </div>
                        <div className="feature">
                            <div className="feature-icon">👑</div>
                            <span>Luxury Beauty Experiences</span>
                        </div>
                    </div>
                    
                    <div className="hero-buttons">
                        <a href="#services" onClick={(e) => handleNavLinkClick(e, '#services')} className="btn btn-primary hero-button">
                            {t('heroButton') || 'Explore Services'}
                        </a>
                        <a href="#contact" onClick={(e) => handleNavLinkClick(e, '#contact')} className="btn btn-secondary hero-button">
                            Book Consultation
                        </a>
                    </div>
                </div>
                
                <div className="beauty-stats">
                    <div className="stat-item">
                        <div className="stat-number">500+</div>
                        <div className="stat-label">Happy Clients</div>
                    </div>
                    <div className="stat-item">
                        <div className="stat-number">15+</div>
                        <div className="stat-label">Years Experience</div>
                    </div>
                    <div className="stat-item">
                        <div className="stat-number">100%</div>
                        <div className="stat-label">Satisfaction</div>
                    </div>
                </div>
            </div>
        </section>

        {/* Welcome CTA Section */}
        <section className="welcome-section section-padding">
            <div className="container welcome-container">
                <h2 className="welcome-title">{t('welcomeTitle') || 'Welcome to Luxury Beauty'}</h2>
                <p className="welcome-message" dangerouslySetInnerHTML={{ 
                    __html: t('welcomeMessage') || 'Where every service is crafted to enhance your natural beauty and celebrate your unique features. Our expert team specializes in beauty treatments designed specifically for women of color.'
                }} />

                {/* Call to Action Section */}
                <div className="cta-buttons">
                    <a href="#services" onClick={(e) => handleNavLinkClick(e, '#services')} className="btn btn-cta">
                        {t('ctaServices') || 'Our Services'}
                    </a>
                    <a href="#projects" onClick={(e) => handleNavLinkClick(e, '#projects')} className="btn btn-secondary">
                        {t('ctaPortfolio') || 'View Portfolio'}
                    </a>
                    <a href="#contact" onClick={(e) => handleNavLinkClick(e, '#contact')} className="btn btn-primary">
                        {t('ctaContact') || 'Get Started'}
                    </a>
                </div>
            </div>
        </section>

        {/* Luxury Image-Based CTA Section */}
        <section className="luxury-cta-section">
            <div className="container">
                <div className="section-header">
                    <h2 className="section-title">Premium Black Beauty Services</h2>
                    <p className="section-subtitle">
                        Experience our exclusive range of luxury beauty treatments designed to enhance and celebrate melanin beauty
                    </p>
                </div>

                <div className="luxury-cards-grid">
                    {/* Wig Services */}
                    <div className="luxury-service-card">
                        <div className="card-image-wrapper">
                            <img 
                                src="https://images.unsplash.com/photo-1610792516307-eaabac9f8435?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=687&q=80"
                                alt="Luxury wigs for black women"
                                className="service-image"
                            />
                            <div className="image-overlay"></div>
                        </div>
                        <div className="card-content">
                            <h3 className="service-name">Wigs & Extensions</h3>
                            <p className="service-description">
                                Custom-designed wigs, professional installations, and premium hair care for natural black hair
                            </p>
                            <a href="#services" onClick={(e) => handleNavLinkClick(e, '#services')} className="service-cta">
                                Discover More
                            </a>
                        </div>
                    </div>

                    {/* Makeup Services */}
                    <div className="luxury-service-card">
                        <div className="card-image-wrapper">
                            <img 
                                src="https://images.unsplash.com/photo-1580610450789-8cb075af7c65?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=687&q=80"
                                alt="Makeup for melanin skin"
                                className="service-image"
                            />
                            <div className="image-overlay"></div>
                        </div>
                        <div className="card-content">
                            <h3 className="service-name">Makeup Artistry</h3>
                            <p className="service-description">
                                Flawless makeup techniques perfected for melanin-rich skin tones and features
                            </p>
                            <a href="#services" onClick={(e) => handleNavLinkClick(e, '#services')} className="service-cta">
                                Book Now
                            </a>
                        </div>
                    </div>

                    {/* Braiding Services */}
                    <div className="luxury-service-card">
                        <div className="card-image-wrapper">
                            <img 
                                src="https://images.unsplash.com/photo-1596704012031-4d64730f0e0c?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=687&q=80"
                                alt="Creative braiding styles"
                                className="service-image"
                            />
                            <div className="image-overlay"></div>
                        </div>
                        <div className="card-content">
                            <h3 className="service-name">Braiding & Styling</h3>
                            <p className="service-description">
                                Artistic braiding, protective styles, and hair care for natural black hair
                            </p>
                            <a href="#services" onClick={(e) => handleNavLinkClick(e, '#services')} className="service-cta">
                                View Styles
                            </a>
                        </div>
                    </div>

                    {/* Skin Care */}
                    <div className="luxury-service-card">
                        <div className="card-image-wrapper">
                            <img 
                                src="https://images.unsplash.com/photo-1570194065650-2f276eef1c77?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=687&q=80"
                                alt="Skin care for black skin"
                                className="service-image"
                            />
                            <div className="image-overlay"></div>
                        </div>
                        <div className="card-content">
                            <h3 className="service-name">Skin Care</h3>
                            <p className="service-description">
                                Specialized treatments for hyperpigmentation and glowing melanin skin
                            </p>
                            <a href="#services" onClick={(e) => handleNavLinkClick(e, '#services')} className="service-cta">
                                Learn More
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    </>
);

export default HomeSection;