import React from 'react';
import './ProjectsSection.css';

const ProjectsSection = ({ t }) => {
    const projects = [
        {
            id: 1,
            image: "https://images.unsplash.com/photo-1519699047748-de8e457a634e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1180&q=80",
            title: "Bridal Beauty Transformation",
            category: "Makeup + Hair Package",
            description: "A stunning soft glam look and expertly installed custom weave that lasted perfectly through the entire event and photoshoot.",
            features: ["Bridal Makeup", "Custom Weave", "Long-lasting Style", "Professional Photos"],
            highlight: "pink"
        },
        {
            id: 2,
            image: "https://images.unsplash.com/photo-1522338147997-18c4cfb2e61c?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1188&q=80",
            title: "Wig Revamp Masterpiece",
            category: "Before & After Transformation",
            description: "Brought an old, tired wig back to life with a deep conditioning treatment, fresh cut, and coloring service.",
            features: ["Deep Conditioning", "Color Treatment", "Styling", "Maintenance"],
            highlight: "purple"
        },
        {
            id: 3,
            image: "https://images.unsplash.com/photo-1512496015859-f55c42f3006f?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80",
            title: "Editorial Shoot Collaboration",
            category: "High-Fashion Glam",
            description: "Provided futuristic nail art and bold, editorial makeup for a magazine feature showcasing our versatility and creativity.",
            features: ["Editorial Makeup", "Nail Art", "Creative Styling", "Photoshoot"],
            highlight: "pink"
        },
        {
            id: 4,
            image: "https://images.unsplash.com/photo-1604654894610-df63bc536371?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=687&q=80",
            title: "Creative Nail Art Collection",
            category: "Gel & Acrylic Designs",
            description: "A showcase of our most creative nail art designs featuring gel extensions and intricate hand-painted artwork.",
            features: ["Gel Extensions", "Hand-painted Art", "Custom Designs", "Long-lasting"],
            highlight: "purple"
        },
        {
            id: 5,
            image: "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80",
            title: "Skin Glow Transformation",
            category: "Facial & Skin Treatment",
            description: "Complete skin transformation with specialized facials and glow-enhancing treatments for radiant, healthy-looking skin.",
            features: ["Deep Cleansing", "Exfoliation", "Hydration", "Glow Enhancement"],
            highlight: "pink"
        },
        {
            id: 6,
            image: "https://images.unsplash.com/photo-1596461404969-9ae70f2830c1?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80",
            title: "Complete Beauty Makeover",
            category: "Full Service Package",
            description: "A complete transformation including hair, makeup, nails, and skin care for a special event preparation.",
            features: ["Hair Styling", "Makeup Artistry", "Nail Design", "Skin Care"],
            highlight: "purple"
        }
    ];

    return (
        <section id="projects" className="projects-section section-padding">
            <div className="container">
                <div className="projects-header">
                    <div className="projects-badge">
                        🎀 Our Portfolio
                    </div>
                    <h2 className="projects-title">Beautiful Transformations</h2>
                    <p className="projects-subtitle">
                        Explore our portfolio of stunning beauty transformations and see the incredible results 
                        we've achieved for our valued clients.
                    </p>
                </div>

                <div className="projects-grid">
                    {projects.map((project) => (
                        <div key={project.id} className={`project-card ${project.highlight}-highlight`}>
                            <div className="card-highlight-border"></div>
                            <div className="project-image-container">
                                <img 
                                    src={project.image} 
                                    alt={project.title}
                                    className="project-image"
                                />
                                <div className="project-overlay"></div>
                                <div className="project-category">{project.category}</div>
                            </div>
                            <div className="project-content">
                                <h3 className="project-name">{project.title}</h3>
                                <p className="project-description">{project.description}</p>
                                <ul className="project-features">
                                    {project.features.map((feature, index) => (
                                        <li key={index}>
                                            <span className="feature-icon">✓</span>
                                            {feature}
                                        </li>
                                    ))}
                                </ul>
                                <div className="project-actions">
                                    <button className="project-cta primary">
                                        View Gallery
                                    </button>
                                    <button className="project-cta secondary">
                                        Learn More
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Portfolio CTA */}
                <div className="portfolio-cta">
                    <div className="cta-content">
                        <h3 className="cta-title">Inspired by Our Work?</h3>
                        <p className="cta-description">
                            Let us create your own beautiful transformation. Book a consultation to discuss your vision.
                        </p>
                        <div className="cta-buttons">
                            <a href="#contact" className="cta-btn primary">
                                Start Your Project
                            </a>
                            <a href="#gallery" className="cta-btn secondary">
                                View Full Portfolio
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default ProjectsSection;