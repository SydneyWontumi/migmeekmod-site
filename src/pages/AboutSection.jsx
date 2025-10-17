import React from 'react';
import LucideIcon from '../utils/LucideIcon';
import './AboutSection.css';

const AboutSection = ({ t }) => (
    <section id="about" className="about-section">
        <div className="about-container">
            {/* Header Section */}
            <div className="about-header">
                <h2 className="about-title">{t('aboutTitle')}</h2>
                <p className="about-subtitle">{t('aboutSubtitle')}</p>
            </div>

            {/* Main Content Grid */}
            <div className="about-content">
                {/* Left Column - Image */}
                <div className="about-image-section">
                    <div className="image-wrapper">
                        <img 
                            src="https://images.unsplash.com/photo-1595475884562-073c30d45670?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2069&q=80"
                            alt="Professional beauty specialist at work"
                            className="about-image"
                        />
                        <div className="image-overlay"></div>
                        <div className="experience-badge">
                            <div className="experience-years">15+</div>
                            <div className="experience-text">Years Experience</div>
                        </div>
                    </div>
                </div>

                {/* Right Column - Content */}
                <div className="about-text-section">
                    {/* Introduction */}
                    <div className="about-intro">
                        <h3 className="intro-title">
                            Excellence in <span className="highlight">Beauty & Care</span>
                        </h3>
                        <p className="intro-description">
                            With over 15 years of dedicated experience in the beauty industry, 
                            we specialize in providing premium services tailored for women of color. 
                            Our commitment to excellence and attention to detail sets us apart.
                        </p>
                    </div>

                    {/* Features Grid */}
                    <div className="features-grid">
                        <div className="feature-card">
                            <div className="feature-icon-wrapper">
                                <LucideIcon name="award" className="feature-icon" />
                            </div>
                            <div className="feature-content">
                                <h4 className="feature-title">Certified Expertise</h4>
                                <p className="feature-description">
                                    Professional certifications and continuous training in latest beauty techniques
                                </p>
                            </div>
                        </div>

                        <div className="feature-card">
                            <div className="feature-icon-wrapper">
                                <LucideIcon name="users" className="feature-icon" />
                            </div>
                            <div className="feature-content">
                                <h4 className="feature-title">Client-Focused</h4>
                                <p className="feature-description">
                                    Personalized consultations and services tailored to your unique needs
                                </p>
                            </div>
                        </div>

                        <div className="feature-card">
                            <div className="feature-icon-wrapper">
                                <LucideIcon name="sparkles" className="feature-icon" />
                            </div>
                            <div className="feature-content">
                                <h4 className="feature-title">Premium Quality</h4>
                                <p className="feature-description">
                                    Only the highest quality products and materials for exceptional results
                                </p>
                            </div>
                        </div>

                        <div className="feature-card">
                            <div className="feature-icon-wrapper">
                                <LucideIcon name="heart" className="feature-icon" />
                            </div>
                            <div className="feature-content">
                                <h4 className="feature-title">Passionate Service</h4>
                                <p className="feature-description">
                                    Genuine care and passion for enhancing natural beauty and confidence
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Stats Section */}
                    <div className="stats-section">
                        <div className="stat-item">
                            <div className="stat-number">500+</div>
                            <div className="stat-label">Happy Clients</div>
                        </div>
                        <div className="stat-item">
                            <div className="stat-number">1000+</div>
                            <div className="stat-label">Services Rendered</div>
                        </div>
                        <div className="stat-item">
                            <div className="stat-number">98%</div>
                            <div className="stat-label">Satisfaction Rate</div>
                        </div>
                    </div>

                    {/* CTA Section */}
                    <div className="about-cta">
                        <a href="#contact" className="cta-button primary">
                            <LucideIcon name="calendar" className="cta-icon" />
                            Book Consultation
                        </a>
                        <a href="#services" className="cta-button secondary">
                            <LucideIcon name="sparkles" className="cta-icon" />
                            View Services
                        </a>
                    </div>
                </div>
            </div>

            {/* Mission Statement */}
            <div className="mission-section">
                <div className="mission-content">
                    <div className="mission-icon">
                        <LucideIcon name="target" className="mission-icon-svg" />
                    </div>
                    <div className="mission-text">
                        <h3 className="mission-title">Our Mission</h3>
                        <p className="mission-description">
                            To empower individuals through exceptional beauty services that celebrate 
                            unique features and enhance natural confidence. We believe everyone deserves 
                            to feel beautiful and confident in their own skin.
                        </p>
                    </div>
                </div>
            </div>
        </div>
    </section>
);

export default AboutSection;