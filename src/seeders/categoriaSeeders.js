import { sequelize } from '../config/database.js';

export default {
  up: async () => {
    const queryInterface = sequelize.getQueryInterface();
    
    const categorias = [{ 
      nombre: 'Electrónica' },{ nombre: 'Ropa' }, { nombre: 'Hogar' }, { nombre: 'Deportes' }
    ];

    for (const cat of categorias) {
      const [exists] = await sequelize.query(
        'SELECT id FROM Categoria WHERE nombre = :nombre',
        { replacements: { nombre: cat.nombre }, type: sequelize.QueryTypes.SELECT }
      );

      if (!exists) {
        await queryInterface.bulkInsert('Categoria', [{
          nombre: cat.nombre,
          createdAt: new Date(),
          updatedAt: new Date()
        }]);
      }
    }
  },

  down: async () => {
    const queryInterface = sequelize.getQueryInterface();
    await queryInterface.bulkDelete('Categoria', null, {});
  }
};
