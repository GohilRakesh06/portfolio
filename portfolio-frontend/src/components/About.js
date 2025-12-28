// frontend/src/components/About.js
import React from 'react';

function About({ content }) {
  return (
    <section id="about">
      <h2>About Me</h2>
      <p>{content}</p>
    </section>
  );
}

export default About;

