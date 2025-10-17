import React from 'react';
import './ServicesSection.css';

const ServicesSection = ({ t, handleNavLinkClick }) => {
    const services = [
        {
            id: 1,
            image: "https://images.unsplash.com/photo-1522338147997-18c4cfb2e61c?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1188&q=80",
            title: "Wigs & Weaves",
            description: "Custom installations, professional styling, and premium maintenance services for flawless hair transformations.",
            features: ["Custom Unit Creation", "Professional Installation", "Styling & Maintenance", "Hair Care Treatments"],
            price: "From $150"
        },
        {
            id: 2,
            image: "https://images.unsplash.com/photo-1512496015859-f55c42f3006f?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80",
            title: "Makeup Artistry",
            description: "Flawless makeup for bridal celebrations, special events, and professional photoshoots.",
            features: ["Bridal Makeup", "Special Events", "Editorial Shoots", "Personal Tutorials"],
            price: "From $120"
        },
        {
            id: 3,
            image: "https://images.unsplash.com/photo-1604654894610-df63bc536371?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=687&q=80",
            title: "Nail Services",
            description: "Creative nail art, gel extensions, and luxury manicure & pedicure experiences.",
            features: ["Gel Extensions", "Nail Art Design", "Luxury Manicures", "Spa Pedicures"],
            price: "From $60"
        },
        {
            id: 4,
            image: "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80",
            title: "Skin Care",
            description: "Rejuvenating facials, specialized treatments, and glow-enhancing services for radiant skin.",
            features: ["Deep Cleansing", "Specialized Facials", "Brow Shaping", "Lash Services"],
            price: "From $80"
        },
        {
            id: 5,
            image: "https://images.unsplash.com/photo-1596461404969-9ae70f2830c1?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80",
            title: "Hair Care",
            description: "Natural and synthetic hair styling, deep conditioning, and restorative treatments.",
            features: ["Deep Conditioning", "Restorative Treatments", "Styling Services", "Maintenance"],
            price: "From $75"
        },
        {
            id: 6,
            image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80",
            title: "Beauty Packages",
            description: "Complete beauty transformations with combined services for special occasions.",
            features: ["Bridal Packages", "Event Packages", "Complete Makeovers", "Custom Bundles"],
            price: "From $250"
        }
    ];

    return (
        <section id="services" className="services-section section-padding">
            <div className="container">
                <div className="services-header">
                    <div className="services-badge">
                        ✨ Our Premium Services
                    </div>
                    <h2 className="services-title">Luxury Beauty Experiences</h2>
                    <p className="services-subtitle">
                        Discover our comprehensive range of premium beauty services designed to enhance 
                        your natural beauty and boost your confidence.
                    </p>
                </div>

                <div className="services-grid">
                    {services.map((service) => (
                        <div key={service.id} className="service-card">
                            <div className="service-image-container">
                                <img 
                                    src={service.image} 
                                    alt={service.title}
                                    className="service-image"
                                />
                                <div className="service-overlay"></div>
                                <div className="service-price">{service.price}</div>
                            </div>
                            <div className="service-content">
                                <h3 className="service-name">{service.title}</h3>
                                <p className="service-description">{service.description}</p>
                                <ul className="service-features">
                                    {service.features.map((feature, index) => (
                                        <li key={index}>{feature}</li>
                                    ))}
                                </ul>
                                <div className="service-actions">
                                    <a 
                                        href="#contact" 
                                        onClick={(e) => handleNavLinkClick(e, '#contact')} 
                                        className="service-cta primary"
                                    >
                                        Book Now
                                    </a>
                                    <button className="service-cta secondary">
                                        Learn More
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                {/* CTA Banner */}
                <div className="services-cta-banner">
                    <div className="cta-content">
                        <h3 className="cta-title">Ready for Your Transformation?</h3>
                        <p className="cta-description">
                            Book a consultation with our beauty experts and discover the perfect services for your needs.
                        </p>
                        <div className="cta-buttons">
                            <a 
                                href="#contact" 
                                onClick={(e) => handleNavLinkClick(e, '#contact')} 
                                className="cta-btn primary"
                            >
                                Book Consultation
                            </a>
                            <a 
                                href="#gallery" 
                                onClick={(e) => handleNavLinkClick(e, '#gallery')} 
                                className="cta-btn secondary"
                            >
                                View Our Work
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default ServicesSection;