// backend/models/Certification.js
const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Certification = sequelize.define('Certification', {
  name: { type: DataTypes.STRING, allowNull: false },
  provider: { type: DataTypes.STRING }
});

module.exports = Certification;

