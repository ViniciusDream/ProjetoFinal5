const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Alert = sequelize.define('Alert', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  nivel: {
    type: DataTypes.ENUM('info', 'warning', 'critical'),
    allowNull: false
  },
  mensagem: {
    type: DataTypes.TEXT,
    allowNull: false
  },
  tempo: {
    type: DataTypes.STRING(50),
    allowNull: false
  }
}, {
  tableName: 'alerts',
  timestamps: true
});

module.exports = Alert;