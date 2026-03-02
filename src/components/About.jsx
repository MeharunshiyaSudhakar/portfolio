import React, { useEffect, useRef, useState } from 'react';
import './About.css';

const About = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current);
      }
    };
  }, []);

  return (
    <section id="about" className={`about ${isVisible ? 'triggered' : ''}`} ref={sectionRef}>
      <div className="container">
        <h2 className="section-title">About Me</h2>
        <div className="about-content">
          <div className="about-text">
            <p>
              I'm a pre-final year Computer Science and Design student at Kongu Engineering College
              with a CGPA of 9.05. Passionate about creating digital solutions that blend aesthetics
              with functionality.
            </p>
            <p>
              As the Joint Secretary of the Self Development Club (2025-2026), I'm actively involved
              in fostering growth and learning within the student community.
            </p>
            <div className="about-details">
              <div className="detail-item">
                <strong>Email:</strong> meharunshiyas26@gmail.com
              </div>
              <div className="detail-item">
                <strong>Education:</strong> BE Computer Science and Design
              </div>
              <div className="detail-item">
                <strong>College:</strong> Kongu Engineering College
              </div>
              <div className="detail-item">
                <strong>CGPA:</strong> 9.05 (Till 5th Semester)
              </div>
            </div>
          </div>
          <div className="about-image">
            <div className="about-img-wrap">
              <div className="about-splash-effect"></div>
              <div className="about-reveal-ring"></div>
              <div className="about-img-glow"></div>
              <img src="/profile.jpg" alt="Meharunshiya Sudhakar" className="about-profile-img" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;