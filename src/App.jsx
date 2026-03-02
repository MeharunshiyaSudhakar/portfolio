import React from 'react';
import './App.css';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Projects from './components/Projects';
import Qualifications from './components/Qualifications';
import Skills from './components/Skills';
import Contact from './components/Contact';
import Achievements from './components/Achievements';
import Certifications from './components/Certifications';

import FloatingBackground from './components/FloatingBackground';

function App() {
  return (
    <div className="App">
      <FloatingBackground />
      <Navbar />
      <Hero />
      <About />
      <Projects />
      <Achievements />
      <Certifications />
      <Qualifications />
      <Skills />
      <Contact />
    </div>
  );
}

export default App;