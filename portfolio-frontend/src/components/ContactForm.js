// frontend/src/components/ContactForm.js
import React, { useState } from 'react';

function ContactForm({ api }) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState('');

  const handleSubmit = e => {
    e.preventDefault();
    api.post('/contact', { name, email, message })
      .then(res => {
        setStatus('Message sent! Thank you.');
        setName(''); setEmail(''); setMessage('');
      })
      .catch(err => {
        setStatus('An error occurred. Please try again.');
      });
  };

  return (
    <section id="contact">
      <h2>Contact Me</h2>
      <form onSubmit={handleSubmit}>
        <label>Name:</label>
        <input value={name} onChange={e => setName(e.target.value)} required />
        <label>Email:</label>
        <input type="email" value={email} onChange={e => setEmail(e.target.value)} required />
        <label>Message:</label>
        <textarea value={message} onChange={e => setMessage(e.target.value)} required />
        <button type="submit">Send Message</button>
      </form>
      <p>{status}</p>
    </section>
  );
}

export default ContactForm;

