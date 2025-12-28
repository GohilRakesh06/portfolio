// frontend/src/components/Projects.js
import React from 'react';

function Projects({ items }) {
  return (
    <section id="projects">
      <h2>Projects</h2>
      {items.map(project => (
        <div key={project.id}>
          <h3>{project.title}</h3>
          <p>{project.description}</p>
        </div>
      ))}
    </section>
  );
}

export default Projects;

