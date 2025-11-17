const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Production = sequelize.define('Production', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  tempo: {
    type: DataTypes.STRING(50),
    allowNull: false
  },
  produzido: {
    type: DataTypes.INTEGER,
    allowNull: false
  }
}, {
  tableName: 'production',
  timestamps: true
});

module.exports = Production;