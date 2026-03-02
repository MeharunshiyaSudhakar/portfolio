import React from 'react';
import './Skills.css';

const Skills = () => {
  const skillCategories = [
    {
      title: "Frontend",
      icon: "fas fa-code",
      skills: ["HTML", "CSS", "JavaScript", "React"]
    },
    {
      title: "Backend",
      icon: "fas fa-server",
      skills: ["Express", "Flask", "Spring Boot"]
    },
    {
      title: "Database",
      icon: "fas fa-database",
      skills: ["MongoDB", "MySQL"]
    },
    {
      title: "Programming",
      icon: "fas fa-laptop-code",
      skills: ["Java", "Python", "C"]
    },
    {
      title: "Tools",
      icon: "fas fa-tools",
      skills: ["Framer", "Figma", "Blender", "Unity"]
    },
    {
      title: "Cloud & Tech",
      icon: "fas fa-cloud",
      skills: ["Render", "Netlify", "MongoDB Atlas", "GitHub"]
    }
  ];

  return (
    <section id="skills" className="skills">
      <div className="container">
        <h2 className="section-title">Skills & Technologies</h2>
        <div className="skills-grid">
          {skillCategories.map((category, index) => (
            <div key={index} className="skill-category">
              <div className="category-header">
                <i className={category.icon}></i>
                <h3>{category.title}</h3>
              </div>
              <div className="skills-list">
                {category.skills.map((skill, skillIndex) => (
                  <span key={skillIndex} className="skill-item">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;