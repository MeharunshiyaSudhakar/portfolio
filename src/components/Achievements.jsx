import React, { useState } from 'react';
import './Achievements.css';

const Achievements = () => {
    const [selectedCertificate, setSelectedCertificate] = useState(null);

    const achievements = [
        {
            id: 1,
            title: "2nd Prize - Devforge '25 Hackathon",
            description: "Recognized for innovation and technical excellence in a competitive 24-hour development challenge.",
            externalLink: "https://drive.google.com/drive/folders/1Ng9_dCEW63jUpVuaMAq5sROaxmJjN7H-",
            category: "Hackathon"
        },
        {
            id: 2,
            title: "1st Prize - Hacknova '26",
            description: "Top honors for developing a cutting-edge solution at the Hacknova inter-college hackathon.",
            externalLink: "https://github.com/MeharunshiyaSudhakar/KEC_VIRTUALTOUR",
            category: "Hackathon"
        },
        {
            id: 3,
            title: "1st Prize - Freelancers Club Hackathon",
            description: "Winner of the project competition organized by the Freelancers Club for real-world problem-solving.",
            externalLink: "https://CareerAiPortal.netlify.app",
            category: "Open Competition"
        },
        {
            id: 4,
            title: "1st Prize - Technofest '25",
            description: "Awarded first place for outstanding technical project demonstration at Technofest.",
            externalLink: "https://drive.google.com/drive/folders/1Ng9_dCEW63jUpVuaMAq5sROaxmJjN7H-",
            category: "Technical Fest"
        }
    ];

    const openLink = (url) => {
        window.open(url, '_blank', 'noopener,noreferrer');
    };

    // Removed closeModal as per instruction to remove modal logic
    // const closeModal = () => {
    //     setSelectedCertificate(null);
    // };

    return (
        <section id="achievements" className="achievements">
            <div className="container">
                <h2 className="section-title">Achievements & Awards</h2>
                <div className="achievements-grid">
                    {achievements.map((achievement) => (
                        <div
                            key={achievement.id}
                            className="achievement-item-card"
                            onClick={() => openLink(achievement.externalLink)}
                        >
                            <div className="achievement-item-content">
                                <div className="achievement-badge">
                                    <i className="fas fa-trophy"></i> {achievement.category}
                                </div>
                                <h3>{achievement.title}</h3>
                                <p>{achievement.description}</p>
                                <button className="view-cert-btn">
                                    <i className="fas fa-external-link-alt"></i> View Result / Code
                                </button>
                            </div>
                            <div className="achievement-overlay-effect"></div>
                        </div>
                    ))}
                </div>
            </div>


        </section>
    );
};

export default Achievements;
