const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Collection = sequelize.define('Collection', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  status: {
    type: DataTypes.STRING(50),
    allowNull: false
  },
  datetime: {
    type: DataTypes.STRING(50),
    allowNull: false
  },
  produced: {
    type: DataTypes.DECIMAL(10, 2),
    allowNull: false
  },
  material: {
    type: DataTypes.DECIMAL(10, 2),
    allowNull: false
  },
  efficiency: {
    type: DataTypes.DECIMAL(5, 2),
    allowNull: false
  },
  temp: {
    type: DataTypes.DECIMAL(5, 2)
  },
  vibration: {
    type: DataTypes.DECIMAL(5, 2)
  },
  observations: {
    type: DataTypes.TEXT
  }
}, {
  tableName: 'collections',
  timestamps: true
});

module.exports = Collection;