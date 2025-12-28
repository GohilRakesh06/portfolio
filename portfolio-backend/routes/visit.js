// backend/routes/visit.js
const express = require('express');
const router = express.Router();
const Visit = require('../models/Visit');

router.get('/', async (req, res) => {
  let visit = await Visit.findOne();
  if (!visit) {
    visit = await Visit.create({ count: 1 });
  } else {
    visit.count += 1;
    await visit.save();
  }
  res.json({ count: visit.count });
});

module.exports = router;

