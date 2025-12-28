// backend/routes/education.js
const express = require('express');
const router = express.Router();
const Education = require('../models/Education');

router.get('/', async (req, res) => {
  const education = await Education.findAll();
  res.json(education);
});

module.exports = router;

