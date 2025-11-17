const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Report = sequelize.define('Report', {
  id: {
    type: DataTypes.STRING(50),
    primaryKey: true
  },
  nome: {
    type: DataTypes.STRING(200),
    allowNull: false
  },
  data: {
    type: DataTypes.STRING(50),
    allowNull: false
  },
  tipo: {
    type: DataTypes.STRING(100),
    allowNull: false
  },
  status: {
    type: DataTypes.STRING(50),
    allowNull: false
  },
  descricao: {
    type: DataTypes.TEXT
  },
  tamanho: {
    type: DataTypes.STRING(50)
  },
  geradoPor: {
    type: DataTypes.STRING(100)
  }
}, {
  tableName: 'reports',
  timestamps: true
});

module.exports = Report;