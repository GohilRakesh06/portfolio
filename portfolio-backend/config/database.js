// backend/config/database.js
console.log("ENV CHECK ↓↓↓");
console.log("DB_HOST:", process.env.DB_HOST);
console.log("DB_USER:", process.env.DB_USER);
console.log("DB_PASSWORD length:", process.env.DB_PASSWORD?.length);
console.log("DB_NAME:", process.env.DB_NAME);
console.log("ENV CHECK ↑↑↑");
const { Sequelize } = require('sequelize');
require('dotenv').config();
console.log("DB_USER =", process.env.DB_PASS);
// Initialize Sequelize with environment variables
const sequelize = new Sequelize(
  process.env.DB_NAME, 
  process.env.DB_USER, 
  process.env.DB_PASSWORD, {
    host: process.env.DB_HOST,
    dialect: 'mysql',
    logging: false
});

module.exports = sequelize;

