// frontend/src/components/Education.js
import React from 'react';

function Education({ items }) {
  return (
    <section id="education">
      <h2>Education</h2>
      {items.map(edu => (
        <div key={edu.id}>
          <h3>{edu.degree}</h3>
          <p>{edu.institution} ({edu.startYear} - {edu.endYear})</p>
          <p>GPA: {edu.gpa}</p>
        </div>
      ))}
    </section>
  );
}

export default Education;

