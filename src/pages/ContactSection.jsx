import React, { useState } from 'react';
import LucideIcon from '../utils/LucideIcon';
import './ContactSection.css';

const ContactSection = ({ t }) => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        service: '',
        message: ''
    });

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        // Handle form submission
        console.log('Form submitted:', formData);
    };

    return (
        <section id="contact" className="contact-section">
            <div className="contact-container">
                {/* Header Section */}
                <div className="contact-header">
                    <h2 className="contact-title">Get In Touch</h2>
                    <p className="contact-subtitle">
                        Ready to transform your beauty experience? Contact us to schedule your 
                        consultation and discover our premium services.
                    </p>
                </div>

                <div className="contact-content">
                    {/* Left Column - Contact Info */}
                    <div className="contact-info">
                        <div className="info-header">
                            <h3 className="info-title">Contact Information</h3>
                            <p className="info-description">
                                Reach out to us through any of these channels. We're here to help 
                                you achieve your beauty goals.
                            </p>
                        </div>

                        <div className="contact-methods">
                            <div className="contact-method">
                                <div className="method-icon">
                                    <LucideIcon name="phone" className="method-icon-svg" />
                                </div>
                                <div className="method-content">
                                    <h4 className="method-title">Phone</h4>
                                    <p className="method-detail">+1 (555) 123-4567</p>
                                    <p className="method-description">Mon-Fri from 8am to 6pm</p>
                                </div>
                            </div>

                            <div className="contact-method">
                                <div className="method-icon">
                                    <LucideIcon name="mail" className="method-icon-svg" />
                                </div>
                                <div className="method-content">
                                    <h4 className="method-title">Email</h4>
                                    <p className="method-detail">hello@migmeekmod.com</p>
                                    <p className="method-description">We reply within 24 hours</p>
                                </div>
                            </div>

                            <div className="contact-method">
                                <div className="method-icon">
                                    <LucideIcon name="map-pin" className="method-icon-svg" />
                                </div>
                                <div className="method-content">
                                    <h4 className="method-title">Studio</h4>
                                    <p className="method-detail">123 Beauty Avenue</p>
                                    <p className="method-description">New York, NY 10001</p>
                                </div>
                            </div>

                            <div className="contact-method">
                                <div className="method-icon">
                                    <LucideIcon name="clock" className="method-icon-svg" />
                                </div>
                                <div className="method-content">
                                    <h4 className="method-title">Hours</h4>
                                    <p className="method-detail">Monday - Saturday</p>
                                    <p className="method-description">9:00 AM - 7:00 PM</p>
                                </div>
                            </div>
                        </div>

                        <div className="social-links">
                            <h4 className="social-title">Follow Us</h4>
                            <div className="social-icons">
                                <a href="#" className="social-link">
                                    <LucideIcon name="instagram" className="social-icon" />
                                </a>
                                <a href="#" className="social-link">
                                    <LucideIcon name="facebook" className="social-icon" />
                                </a>
                                <a href="#" className="social-link">
                                    <LucideIcon name="twitter" className="social-icon" />
                                </a>
                                <a href="#" className="social-link">
                                    <LucideIcon name="youtube" className="social-icon" />
                                </a>
                            </div>
                        </div>
                    </div>

                    {/* Right Column - Contact Form */}
                    <div className="contact-form-section">
                        <div className="form-header">
                            <h3 className="form-title">Schedule Your Consultation</h3>
                            <p className="form-description">
                                Fill out the form below and we'll get back to you within 24 hours 
                                to schedule your personalized consultation.
                            </p>
                        </div>

                        <form onSubmit={handleSubmit} className="contact-form">
                            <div className="form-row">
                                <div className="form-group">
                                    <label htmlFor="name" className="form-label">Full Name</label>
                                    <input
                                        type="text"
                                        id="name"
                                        name="name"
                                        value={formData.name}
                                        onChange={handleChange}
                                        className="form-input"
                                        placeholder="Enter your full name"
                                        required
                                    />
                                </div>
                                <div className="form-group">
                                    <label htmlFor="email" className="form-label">Email Address</label>
                                    <input
                                        type="email"
                                        id="email"
                                        name="email"
                                        value={formData.email}
                                        onChange={handleChange}
                                        className="form-input"
                                        placeholder="Enter your email"
                                        required
                                    />
                                </div>
                            </div>

                            <div className="form-row">
                                <div className="form-group">
                                    <label htmlFor="phone" className="form-label">Phone Number</label>
                                    <input
                                        type="tel"
                                        id="phone"
                                        name="phone"
                                        value={formData.phone}
                                        onChange={handleChange}
                                        className="form-input"
                                        placeholder="Enter your phone number"
                                    />
                                </div>
                                <div className="form-group">
                                    <label htmlFor="service" className="form-label">Service Interest</label>
                                    <select
                                        id="service"
                                        name="service"
                                        value={formData.service}
                                        onChange={handleChange}
                                        className="form-input"
                                        required
                                    >
                                        <option value="">Select a service</option>
                                        <option value="wigs">Wig Installation</option>
                                        <option value="makeup">Makeup Artistry</option>
                                        <option value="braiding">Braiding & Styling</option>
                                        <option value="skincare">Skin Care</option>
                                        <option value="other">Other Services</option>
                                    </select>
                                </div>
                            </div>

                            <div className="form-group">
                                <label htmlFor="message" className="form-label">Message</label>
                                <textarea
                                    id="message"
                                    name="message"
                                    value={formData.message}
                                    onChange={handleChange}
                                    className="form-textarea"
                                    placeholder="Tell us about your beauty needs and preferences..."
                                    rows="5"
                                    required
                                ></textarea>
                            </div>

                            <button type="submit" className="submit-button">
                                <LucideIcon name="send" className="submit-icon" />
                                Send Message
                            </button>
                        </form>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default ContactSection;