import React, { useEffect, useRef } from 'react';
import './Qualifications.css';

const Qualifications = () => {
  const sectionRef = useRef(null);

  useEffect(() => {
    const createParticles = () => {
      const section = sectionRef.current;
      if (!section) return;

      // Remove existing particles
      const existingParticles = section.querySelectorAll('.qualification-particle');
      existingParticles.forEach(particle => particle.remove());

      // Create new particles
      for (let i = 0; i < 15; i++) {
        const particle = document.createElement('div');
        particle.className = 'qualification-particle';
        particle.style.left = `${Math.random() * 100}%`;
        particle.style.animationDelay = `${Math.random() * 6}s`;
        particle.style.animationDuration = `${4 + Math.random() * 4}s`;
        section.appendChild(particle);
      }
    };

    createParticles();
    window.addEventListener('resize', createParticles);

    return () => {
      window.removeEventListener('resize', createParticles);
    };
  }, []);

  const education = [
    {
      id: 1,
      degree: "BE Computer Science and Design",
      institution: "Kongu Engineering College",
      year: "2023-2027",
      description: "CGPA: 9.05 (Till 5th Semester)",
      icon: "fas fa-code"
    },
    {
      id: 2,
      degree: "HSC",
      institution: "Kongu Vellalar Matriculation Higher Secondary School",
      year: "2021-2023",
      description: "Percentage: 91.6%",
      icon: "fas fa-school"
    },
    {
      id: 3,
      degree: "SSLC",
      institution: "Komarappa Sengunthar Girls High School",
      year: "2020-2021",
      description: "Completed Secondary Education",
      icon: "fas fa-book-open"
    }
  ];

  const achievements = [
    {
      id: 1,
      title: "Joint Secretary",
      organization: "Self Development Club, Kongu Engineering College",
      year: "2025-2026",
      description: "Leading student development initiatives and events",
      icon: "fas fa-users-gear"
    }
  ];

  return (
    <section id="qualifications" className="qualifications" ref={sectionRef}>
      <div className="container">
        <h2 className="section-title">Qualifications</h2>

        <div className="qualifications-content">
          <div className="education-section">
            <h3 className="qualification-heading">
              <i className="fas fa-graduation-cap"></i> Education
            </h3>
            <div className="timeline">
              {education.map(edu => (
                <div key={edu.id} className="timeline-item">
                  <div className="timeline-icon">
                    <i className={edu.icon}></i>
                  </div>
                  <div className="timeline-content">
                    <h4>{edu.degree}</h4>
                    <p className="institution">{edu.institution}</p>
                    <p className="year">{edu.year}</p>
                    <p className="description">{edu.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="achievements-section">
            <h3 className="qualification-heading">
              <i className="fas fa-trophy"></i> Clubs and cells
            </h3>
            <div className="achievements-grid">
              {achievements.map(achievement => (
                <div key={achievement.id} className="achievement-card">
                  <div className="achievement-icon">
                    <i className={achievement.icon}></i>
                  </div>
                  <div className="achievement-content">
                    <h4>{achievement.title}</h4>
                    <p className="organization">{achievement.organization}</p>
                    <p className="year">{achievement.year}</p>
                    <p className="description">{achievement.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Qualifications;