import React from 'react';
import './GallerySection.css';

const GallerySection = ({ t }) => {
    const galleryImages = [
        {
            id: 1,
            src: "/images/gallery/wig-installation.jpg",
            alt: "Wig installation transformation",
            title: "Wig Installation"
        },
        {
            id: 2,
            src: "/images/gallery/makeup-artistry.jpg",
            alt: "Makeup artistry for melanin skin",
            title: "Makeup Artistry"
        },
        {
            id: 3,
            alt: "Creative braiding styles",
            title: "Braiding & Styling"
        },
        {
            id: 4,
            src: "/images/gallery/skincare-treatment.jpg",
            alt: "Professional skin care",
            title: "Skin Care"
        },
        {
            id: 5,
            src: "/images/gallery/hair-styling.jpg",
            alt: "Hair styling transformation",
            title: "Hair Styling"
        },
        {
            id: 6,
            src: "/images/gallery/beauty-transformation.jpg",
            alt: "Complete beauty makeover",
            title: "Full Transformation"
        }
    ];

    // Fallback images from Unsplash if local images don't exist
    const fallbackImages = [
        "https://images.unsplash.com/photo-1610792516307-eaabac9f8435?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=687&q=80",
        "https://images.unsplash.com/photo-1580610450789-8cb075af7c65?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=687&q=80",
        "https://images.unsplash.com/photo-1596704012031-4d64730f0e0c?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=687&q=80",
        "https://images.unsplash.com/photo-1570194065650-2f276eef1c77?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=687&q=80",
        "https://images.unsplash.com/photo-1596464716127-f2a82984de30?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80",
        "https://images.unsplash.com/photo-1519699047748-de8e457a634e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1160&q=80"
    ];

    const getImageSrc = (image, index) => {
        return image.src || fallbackImages[index];
    };

    return (
        <section id="gallery" className="gallery-section">
            <div className="gallery-container">
                {/* Header Section */}
                <div className="gallery-header">
                    <h2 className="gallery-title">Our Work</h2>
                    <p className="gallery-subtitle">
                        Beautiful transformations that speak for themselves
                    </p>
                </div>

                {/* Simple Image Grid */}
                <div className="gallery-grid">
                    {galleryImages.map((image, index) => (
                        <div key={image.id} className="gallery-item">
                            <div className="image-container">
                                <img 
                                    src={getImageSrc(image, index)} 
                                    alt={image.alt}
                                    className="gallery-image"
                                    onError={(e) => {
                                        e.target.src = fallbackImages[index];
                                    }}
                                />
                                <div className="image-overlay">
                                    <h4 className="image-title">{image.title}</h4>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Simple CTA */}
                <div className="gallery-cta">
                    <h3>Love What You See?</h3>
                    <p>Let's create your own beautiful transformation</p>
                    <a href="#contact" className="cta-button">Book Your Session</a>
                </div>
            </div>
        </section>
    );
};

export default GallerySection;