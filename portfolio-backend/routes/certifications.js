// backend/routes/certifications.js
const express = require('express');
const router = express.Router();
const Certification = require('../models/Certification');

router.get('/', async (req, res) => {
  const certs = await Certification.findAll();
  res.json(certs);
});

module.exports = router;

