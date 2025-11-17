const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Order = sequelize.define('Order', {
  id: {
    type: DataTypes.STRING(50),
    primaryKey: true
  },
  product: {
    type: DataTypes.STRING(200),
    allowNull: false
  },
  quantity: {
    type: DataTypes.INTEGER,
    allowNull: false
  },
  produced: {
    type: DataTypes.INTEGER,
    defaultValue: 0
  },
  status: {
    type: DataTypes.ENUM('Aguardando', 'Em Produção', 'Concluída'),
    allowNull: false
  },
  priority: {
    type: DataTypes.ENUM('Baixa', 'Normal', 'Alta'),
    allowNull: false
  },
  startDate: {
    type: DataTypes.STRING(50),
    allowNull: false
  },
  deadline: {
    type: DataTypes.STRING(50),
    allowNull: false
  },
  progress: {
    type: DataTypes.INTEGER,
    defaultValue: 0
  },
  operator: {
    type: DataTypes.STRING(100)
  },
  machine: {
    type: DataTypes.STRING(100)
  },
  paused: {
    type: DataTypes.BOOLEAN,
    defaultValue: false
  }
}, {
  tableName: 'orders',
  timestamps: true
});

module.exports = Order;