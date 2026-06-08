import { DataTypes } from 'sequelize';
import { sequelize } from '../config/database.js';

const Producto = sequelize.define('Producto', {
  id: { 
    type: DataTypes.INTEGER, 
    primaryKey: true,
    autoIncrement: true
  },
  nombre: { 
    type: DataTypes.STRING,
    allowNull: false
  },
  precio: { 
    type: DataTypes.DECIMAL(10, 2),
    allowNull: false
  },
  stock: { 
    type: DataTypes.INTEGER,
    allowNull: false
  }
});

export default Producto;