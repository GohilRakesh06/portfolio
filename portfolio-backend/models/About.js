// backend/models/About.js
const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const About = sequelize.define('About', {
  content: { type: DataTypes.TEXT, allowNull: false }
});

module.exports = About;

