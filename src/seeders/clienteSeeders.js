import { sequelize } from '../config/database.js';

export default {
  up: async () => {
    const queryInterface = sequelize.getQueryInterface();
    
    const clientes = [
      { nombre: 'Ana Ibarra', telefono: '351444444', email: 'anagabrielaibarra58@gmail.com' },
      { nombre: 'Maria Ibarra', telefono: '351444445', email: 'mariaibarra@gmail.com' },
      { nombre: 'Carlos Ibarra', telefono: '351444466', email: 'carlosibarra@gmail.com' }
    ];

    for (const c of clientes) {
        const [exists] = await sequelize.query(
        'SELECT id FROM Clientes WHERE email = :email',
        { replacements: { email: c.email }, type: sequelize.QueryTypes.SELECT }
      );

      if (!exists) {
        await queryInterface.bulkInsert('Clientes', [{
          nombre: c.nombre,
          telefono: c.telefono,
          email: c.email,
          createdAt: new Date(),
          updatedAt: new Date()
        }]);
      }
    }
  },

  down: async () => {
    const queryInterface = sequelize.getQueryInterface();
    await queryInterface.bulkDelete('Clientes', null, {});
  }
};