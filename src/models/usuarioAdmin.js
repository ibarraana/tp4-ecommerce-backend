import { DataTypes } from 'sequelize';
import { sequelize } from '../config/database.js';

const usuarioAdmin = sequelize.define('UsuarioAdmin', {
  id: { 
    type: DataTypes.INTEGER, 
    primaryKey: true,
    autoIncrement: true
  },
  nombre: { 
    type: DataTypes.STRING,
    allowNull: false
  },
  email: { 
    type: DataTypes.STRING,
    allowNull: false
  },
  password: { 
    type: DataTypes.STRING,
    allowNull: false
  }
});

export default usuarioAdmin;