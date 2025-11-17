const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Sensor = sequelize.define('Sensor', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  tempo: {
    type: DataTypes.STRING(50),
    allowNull: false
  },
  temperatura: {
    type: DataTypes.DECIMAL(5, 2),
    allowNull: false
  },
  umidade: {
    type: DataTypes.DECIMAL(5, 2),
    allowNull: false
  },
  potencia: {
    type: DataTypes.DECIMAL(8, 2),
    allowNull: false
  },
  material_kg: {
    type: DataTypes.DECIMAL(8, 2),
    allowNull: false
  },
  vibracao: {
    type: DataTypes.DECIMAL(5, 2),
    allowNull: false
  }
}, {
  tableName: 'sensors',
  timestamps: true
});

module.exports = Sensor;