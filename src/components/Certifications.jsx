import React, { useState } from 'react';
import './Certifications.css';

const Certifications = () => {
    const [selectedCert, setSelectedCert] = useState(null);

    const certifications = [
        {
            id: 1,
            title: "Oracle APEX Cloud Developer",
            provider: "Oracle University",
            date: "May 2025",
            description: "Certified Professional in cloud-native application development using Oracle APEX and SQL. License: 101646935APEX24CDOCP",
            certImg: "/oracle_cert.png",
            icon: "fas fa-laptop-code"
        },
        {
            id: 2,
            title: "MongoDB Associate Developer",
            provider: "MongoDB, Inc.",
            date: "July 2025",
            description: "Certified proficiency in building high-performance applications with MongoDB. License: MDBh807ksnnet",
            certImg: "/mongodb_cert.png",
            icon: "fas fa-leaf"
        }
    ];

    const openModal = (img) => {
        setSelectedCert(img);
    };

    const closeModal = () => {
        setSelectedCert(null);
    };

    return (
        <section id="certifications" className="certifications">
            <div className="container">
                <h2 className="section-title">Certifications</h2>
                <div className="certs-grid">
                    {certifications.map((cert) => (
                        <div
                            key={cert.id}
                            className="cert-card"
                            onClick={() => openModal(cert.certImg)}
                        >
                            <div className="cert-icon">
                                <i className={cert.icon}></i>
                            </div>
                            <div className="cert-info">
                                <span className="cert-provider">{cert.provider} • {cert.date}</span>
                                <h3>{cert.title}</h3>
                                <p>{cert.description}</p>
                                <div className="view-link">
                                    <i className="fas fa-certificate"></i> View Credential
                                </div>
                            </div>
                            <div className="cert-glow"></div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Modal - Reusing logic for consistency */}
            {selectedCert && (
                <div className="certificate-modal" onClick={closeModal}>
                    <div className="modal-content" onClick={(e) => e.stopPropagation()}>
                        <button className="close-modal" onClick={closeModal}>&times;</button>
                        <div className="certificate-image-container">
                            <img src={selectedCert} alt="Certificate Proof" className="full-cert-img" />
                        </div>
                    </div>
                </div>
            )}
        </section>
    );
};

export default Certifications;
