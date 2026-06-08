import { sequelize } from '../config/database.js';

export default {
  up: async () => {
    const queryInterface = sequelize.getQueryInterface();
    
    const productos = [
      { nombre: 'Minicomponente', precio: 55599.99, stock: 50, categoriaNombre: 'Electrónica' },
      { nombre: 'Televisor', precio: 88899.99, stock: 20, categoriaNombre: 'Bazar' },
      { nombre: 'Camisa', precio: 12219.99, stock: 100, categoriaNombre: 'Ropa' },
      { nombre: 'Olla Essen', precio: 2534.50, stock: 35, categoriaNombre: 'Hogar' }
    ];

    for (const p of productos) {
      const [categoria] = await sequelize.query(
        'SELECT id FROM Categoria WHERE nombre = :nombre',
        { replacements: { nombre: p.categoriaNombre }, type: sequelize.QueryTypes.SELECT }
      );

      if (categoria) {
        const [exists] = await sequelize.query(
          'SELECT id FROM Productos WHERE nombre = :nombre',
          { replacements: { nombre: p.nombre }, type: sequelize.QueryTypes.SELECT }
        );

        if (!exists) {
          await queryInterface.bulkInsert('Productos', [{
            nombre: p.nombre,
            precio: p.precio,
            stock: p.stock,
            CategoriaId: categoria.id, 
            createdAt: new Date(),
            updatedAt: new Date()
          }]);
        }
      }
    }
  },

  down: async () => {
    const queryInterface = sequelize.getQueryInterface();
    await queryInterface.bulkDelete('Productos', null, {});
  }
};
