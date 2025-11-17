const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Audit = sequelize.define('Audit', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  usuario: {
    type: DataTypes.STRING(100),
    allowNull: false
  },
  acao: {
    type: DataTypes.TEXT,
    allowNull: false
  },
  tempo: {
    type: DataTypes.STRING(50),
    allowNull: false
  }
}, {
  tableName: 'audit',
  timestamps: true
});

module.exports = Audit;