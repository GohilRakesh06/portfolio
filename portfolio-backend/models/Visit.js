// backend/models/Visit.js
const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Visit = sequelize.define('Visit', {
  count: { type: DataTypes.INTEGER, defaultValue: 0 }
});

module.exports = Visit;

