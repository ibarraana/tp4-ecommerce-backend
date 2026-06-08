import { sequelize } from '../config/database.js';

export default {
  up: async () => {
    const queryInterface = sequelize.getQueryInterface();
    
    const usuariosAdmin = [
      { nombre: 'Admin General', email: 'admin@gmail.com', password: 'adminpassword123' },
      { nombre: 'Soporte Técnico', email: 'soporte@gmail.com', password: 'soportepassword456' }
    ];

    for (const admin of usuariosAdmin) {
      const [exists] = await sequelize.query(
        'SELECT id FROM UsuarioAdmins WHERE email = :email',
        { replacements: { email: admin.email }, type: sequelize.QueryTypes.SELECT }
      );

      if (!exists) {
        await queryInterface.bulkInsert('UsuarioAdmins', [{
          nombre: admin.nombre,
          email: admin.email,
          password: admin.password, 
          createdAt: new Date(),
          updatedAt: new Date()
        }]);
      }
    }
  },

  down: async () => {
    const queryInterface = sequelize.getQueryInterface();
    await queryInterface.bulkDelete('UsuarioAdmins', null, {});
  }
};
