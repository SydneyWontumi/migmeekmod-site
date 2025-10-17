import React from 'react';
import LucideIcon from '../utils/LucideIcon';
import { navItems } from '../translations';
import './Footer.css';

const Footer = ({ t, handleNavLinkClick }) => (
    <footer className="footer">
        <div className="container">
            <div className="footer-grid">
                {/* Logo/Branding */}
                <div className="footer-brand">
                    <a href="#home" onClick={(e) => handleNavLinkClick(e, '#home')} className="footer-logo">
                        migmeekmod<span className="footer-logo-suffix">LTD</span>
                    </a>
                    <p className="footer-tagline">{t('footerTagline')}</p>
                </div>

                {/* Quick Links */}
                <div className="footer-links">
                    <h3 className="footer-heading">{t('footerLinksTitle')}</h3>
                    <ul className="footer-links-list">
                        {navItems.map(section => (
                            <li key={section}>
                                <a href={`#${section}`} onClick={(e) => handleNavLinkClick(e, `#${section}`)} className="footer-link">
                                    {t(`nav${section.charAt(0).toUpperCase() + section.slice(1)}`)}
                                </a>
                            </li>
                        ))}
                    </ul>
                </div>

                {/* Business Hours */}
                <div className="footer-hours">
                    <h3 className="footer-heading">{t('footerHoursTitle')}</h3>
                    <p className="footer-hour-item">{t('footerHoursMonFri')}</p>
                    <p className="footer-hour-item">{t('footerHoursSat')}</p>
                    <p className="footer-hour-item">{t('footerHoursSun')}</p>
                </div>

                {/* Social Media Handles */}
                <div className="footer-social">
                    <h3 className="footer-heading">{t('footerSocialTitle')}</h3>
                    <div className="social-icons">
                        <a href="#" target="_blank" className="social-link">
                            <LucideIcon name="instagram" className="social-icon" />
                        </a>
                        <a href="#" target="_blank" className="social-link">
                            <LucideIcon name="send" className="social-icon" />
                        </a>
                        <a href="#" target="_blank" className="social-link">
                            <LucideIcon name="facebook" className="social-icon" />
                        </a>
                    </div>
                    <p className="footer-location">Accra, Ghana</p>
                </div>
            </div>

            {/* Copyright */}
            <div className="footer-copyright">
                <p>Copyright © {new Date().getFullYear()} migmeekmodLTD. {t('footerRights')}</p>
                <p>{t('footerDesign')}</p>
            </div>
        </div>
    </footer>
);

export default Footer;