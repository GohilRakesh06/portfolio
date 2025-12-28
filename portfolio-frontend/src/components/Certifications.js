// frontend/src/components/Certifications.js
import React from 'react';

function Certifications({ items }) {
  return (
    <section id="certifications">
      <h2>Certifications & Training</h2>
      <ul>
        {items.map(cert => (
          <li key={cert.id}>{cert.name} - {cert.provider}</li>
        ))}
      </ul>
    </section>
  );
}

export default Certifications;

