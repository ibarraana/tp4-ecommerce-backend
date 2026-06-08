import { sequelize } from '../config/database.js';

export default {
  up: async () => {
    const queryInterface = sequelize.getQueryInterface();

    const pedidos = [
      { fecha: new Date('2026-06-01'), total: 150.50, clienteEmail: 'sergio@gmail.com' },
      { fecha: new Date('2026-06-05'), total: 89.99, clienteEmail: 'lorena@gmail.com' },
      { fecha: new Date('2026-06-07'), total: 210.00, clienteEmail: 'marcos@gmail.com' }
    ];

    for (const p of pedidos) {
      const [cliente] = await sequelize.query(
        'SELECT id FROM Clientes WHERE email = :email',
        { replacements: { email: p.clienteEmail }, type: sequelize.QueryTypes.SELECT }
      );

      if (cliente) {
        const [exists] = await sequelize.query(
          'SELECT id FROM Pedidos WHERE fecha = :fecha AND total = :total AND ClienteId = :clienteId',
          { 
            replacements: { fecha: p.fecha, total: p.total, clienteId: cliente.id }, 
            type: sequelize.QueryTypes.SELECT 
          }
        );

        if (!exists) {
          await queryInterface.bulkInsert('Pedidos', [{
            fecha: p.fecha,
            total: p.total,
            ClienteId: cliente.id, 
            createdAt: new Date(),
            updatedAt: new Date()
          }]);
        }
      }
    }
  },

  down: async () => {
    const queryInterface = sequelize.getQueryInterface();
    await queryInterface.bulkDelete('Pedidos', null, {});
  }
};