// backend/routes/contact.js
const express = require('express');
const router = express.Router();
const Contact = require('../models/Contact');

router.post('/', async (req, res) => {
  const { name, email, message } = req.body;
  await Contact.create({ name, email, message });
  res.json({ message: 'Contact message received.' });
});

module.exports = router;

