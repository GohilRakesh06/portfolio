// backend/models/Skill.js
const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Skill = sequelize.define('Skill', {
  name: { type: DataTypes.STRING, allowNull: false }
});

module.exports = Skill;

