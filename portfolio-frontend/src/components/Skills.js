// frontend/src/components/Skills.js
import React from 'react';

function Skills({ items }) {
  return (
    <section id="skills">
      <h2>Skills</h2>
      <ul>
        {items.map(skill => <li key={skill.id}>{skill.name}</li>)}
      </ul>
    </section>
  );
}

export default Skills;

