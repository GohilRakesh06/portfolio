// frontend/src/App.js
import React, { useEffect, useState } from 'react';
import axios from 'axios';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Certifications from './components/Certifications';
import Education from './components/Education';
import ContactForm from './components/ContactForm';
import VisitorCounter from './components/VisitorCounter';

function App() {
  const [about, setAbout] = useState('');
  const [skills, setSkills] = useState([]);
  const [projects, setProjects] = useState([]);
  const [certifications, setCertifications] = useState([]);
  const [education, setEducation] = useState([]);

  // Base URL of backend API
  const api = axios.create({ baseURL: 'http://localhost:5000/api' });

  useEffect(() => {
    // Fetch all data on mount
    api.get('/about').then(res => setAbout(res.data.content));
    api.get('/skills').then(res => setSkills(res.data));
    api.get('/projects').then(res => setProjects(res.data));
    api.get('/certifications').then(res => setCertifications(res.data));
    api.get('/education').then(res => setEducation(res.data));
  }, []);

  return (
    <div className="App">
      <header className="App-header">
        <h1>Rakesh Gohil</h1>
      </header>
      <About content={about} />
      <Skills items={skills} />
      <Projects items={projects} />
      <Certifications items={certifications} />
      <Education items={education} />
      <ContactForm api={api} />
      <VisitorCounter api={api} />
    </div>
  );
}

export default App;

