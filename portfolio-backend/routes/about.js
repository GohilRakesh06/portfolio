// backend/routes/about.js
const express = require('express');
const router = express.Router();
const About = require('../models/About');

router.get('/', async (req, res) => {
  const about = await About.findOne();
  res.json(about);
});

module.exports = router;

