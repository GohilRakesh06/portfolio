// backend/models/Education.js
const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Education = sequelize.define('Education', {
  degree: { type: DataTypes.STRING, allowNull: false },
  institution: { type: DataTypes.STRING, allowNull: false },
  startYear: { type: DataTypes.STRING },
  endYear: { type: DataTypes.STRING },
  gpa: { type: DataTypes.FLOAT }
});

module.exports = Education;

