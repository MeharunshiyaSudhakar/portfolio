import React from 'react';
import './Projects.css';

const Projects = () => {
  const projects = [
    {
      id: 1,
      title: "GeoFace SmartAttendance System",
      description: "Geoface-based attendance system using MERN stack with facial recognition and location tracking for automated attendance management.",
      technologies: ["MongoDB", "Express", "React", "Node.js", "Face API", "Geolocation"],
      githubLinks: [
        { label: "Github", url: "https://github.com/MeharunshiyaSudhakar/GeoFace_SmartAttendance_system" }
      ],
      category: "Full Stack"
    },
    {
      id: 2,
      title: "Alumnex",
      description: "Alumni connection platform built with Flutter, facilitating networking between alumni and current students with event management features.",
      technologies: ["Flutter", "Dart", "Firebase", "REST API"],
      githubLinks: [
        { label: "Github", url: "https://github.com/MeharunshiyaSudhakar/Alumnex" }
      ],
      category: "Mobile Development"
    },
    {
      id: 3,
      title: "KEC VIRTUAL TOUR",
      description: "A comprehensive virtual tour of the campus created using Insta360 cameras and 3DVista Pro to provide an immersive 360-degree experience.",
      technologies: ["3DVista Pro", "Insta360", "Interactive Media"],
      githubLinks: [
        { label: "Github", url: "https://github.com/MeharunshiyaSudhakar/KEC_VIRTUALTOUR" }
      ],
      category: "AR/VR"
    },
    {
      id: 4,
      title: "CareerAI",
      description: "AI-driven career guidance platform that analyzes user skills and interests to provide personalized roadmap and job suggestions.",
      technologies: ["Python", "Flask", "OpenRouter AI", "React"],
      githubLinks: [
        { label: "Github", url: "https://github.com/MeharunshiyaSudhakar/CareerAI" }
      ],
      category: "Prompt engineering"
    },
    {
      id: 5,
      title: "SmartPrep AI",
      description: "An advanced AI-powered study assistant that helps in personalized learning, exam preparation, and concept mastery.",
      technologies: ["React", "Node.js", "Express", "MongoDB", "OpenRouter AI"],
      githubLinks: [
        { label: "Frontend", url: "https://github.com/MeharunshiyaSudhakar/smartstudy-ai" },
        { label: "Backend", url: "https://github.com/MeharunshiyaSudhakar/smartstudy-ai-backend" }
      ],
      category: "Prompt engineering"
    },
    {
      id: 6,
      title: "Grace Church Community",
      description: "A robust community management system for ecclesiastical organizations, streamlining membership and event tracking.",
      technologies: ["React", "Node.js", "Express", "PostgreSQL"],
      githubLinks: [
        { label: "Frontend", url: "https://github.com/MeharunshiyaSudhakar/Church_frontend" },
        { label: "Backend", url: "https://github.com/MeharunshiyaSudhakar/church_backend" }
      ],
      category: "Web Development"
    },
    {
      id: 7,
      title: "Portfolio",
      description: "My personal portfolio website showcasing my professional work, skills, and certifications in a modern aesthetic.",
      technologies: ["React", "Vite", "Framer Motion", "CSS3"],
      githubLinks: [
        { label: "Github", url: "https://github.com/MeharunshiyaSudhakar/portfolio" }
      ],
      category: "Web Development"
    }
  ];

  return (
    <section id="projects" className="projects glitter-bg">
      <div className="container">
        <h2 className="section-title">My Projects</h2>
        <div className="projects-grid">
          {projects.map(project => (
            <div key={project.id} className="project-card">
              <div className="project-header">
                <span className="project-category">{project.category}</span>
                <div className="project-glow"></div>
              </div>
              <div className="project-content">
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <div className="project-tech">
                  {project.technologies.map(tech => (
                    <span key={tech} className="tech-tag">{tech}</span>
                  ))}
                </div>
                <div className="project-links multiple-links">
                  {project.githubLinks.map((link, idx) => (
                    <a key={idx} href={link.url} target="_blank" rel="noopener noreferrer" className="btn btn-outline">
                      <i className="fab fa-github"></i> {link.label}
                    </a>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;