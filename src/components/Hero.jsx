import React, { useEffect, useRef, useState } from 'react';
import './Hero.css';

const Hero = () => {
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
    <section id="home" className={`hero ${isVisible ? 'triggered' : ''}`} ref={sectionRef}>
      <div className="hero-container">
        <div className="hero-content">
          <div className="glitter-overlay"></div>
          <h1 className="hero-title cinematic-reveal">
            Hi, I'm <span className="name-glow">Meharunshiya Sudhakar</span>
          </h1>
          <p className="hero-subtitle cinematic-reveal-delayed-1">
            Full Stack Developer • UI/UX Designer • AR/VR Developer
          </p>
          <p className="hero-description cinematic-reveal-delayed-2">
            Crafting digital experiences with cutting-edge technology and innovative design
          </p>
          <div className="hero-buttons animate-fade-in">
            <a href="#projects" className="btn">View My Work</a>
            <a href="#contact" className="btn btn-outline">Get In Touch</a>
          </div>
          <div className="hero-social animate-fade-in">
            <a href="https://www.linkedin.com/in/meharunshiya-s-136a0b32b" target="_blank" rel="noopener noreferrer">
              <i className="fab fa-linkedin"></i>
            </a>
            <a href="https://github.com/MeharunshiyaSudhakar" target="_blank" rel="noopener noreferrer">
              <i className="fab fa-github"></i>
            </a>
            <a href="mailto:meharunshiyas26@gmail.com">
              <i className="fas fa-envelope"></i>
            </a>
          </div>
        </div>

        <div className="hero-image-container animate-image-reveal">
          <div className="hero-splash-effect"></div>
          <div className="hero-image-glow"></div>
          <div className="hero-image-ring"></div>
          <img src="/profile_home.jpeg" alt="Meharunshiya Sudhakar" className="hero-profile-image" />
        </div>
      </div>
    </section>
  );
};

export default Hero;