import { DataTypes } from 'sequelize';
import { sequelize } from '../config/database.js';

const Pedido = sequelize.define('Pedido', {
  id: { 
    type: DataTypes.INTEGER, 
    primaryKey: true,
    autoIncrement: true
  },
  fecha: { 
    type: DataTypes.DATE,
    allowNull: false
  },
  total: { 
    type: DataTypes.DECIMAL(10, 2),
    allowNull: false
  }
});

export default Pedido;