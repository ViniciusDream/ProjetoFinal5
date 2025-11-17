const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const NonConformity = sequelize.define('NonConformity', {
  id: {
    type: DataTypes.STRING(50),
    primaryKey: true
  },
  type: {
    type: DataTypes.STRING(100),
    allowNull: false
  },
  description: {
    type: DataTypes.TEXT,
    allowNull: false
  },
  severity: {
    type: DataTypes.ENUM('Baixa', 'Média', 'Alta'),
    allowNull: false
  },
  status: {
    type: DataTypes.ENUM('Aberta', 'Em Análise', 'Resolvida'),
    allowNull: false
  },
  date: {
    type: DataTypes.STRING(50),
    allowNull: false
  },
  lote: {
    type: DataTypes.STRING(50),
    allowNull: false
  },
  responsible: {
    type: DataTypes.STRING(100),
    allowNull: false
  },
  details: {
    type: DataTypes.TEXT
  },
  actions: {
    type: DataTypes.TEXT
  },
  createdBy: {
    type: DataTypes.STRING(100)
  }
}, {
  tableName: 'nonconformities',
  timestamps: true
});

module.exports = NonConformity;