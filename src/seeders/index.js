import clientes from './clientesSeeder.js'; 
import categoria from './categoriaSeeders.js';
import pedido from './pedidoSeeder.js';
import producto from './productoSeeders.js';
import usuariosAdmin from './usuarioAdminSeeders.js';

const runSeeds = async () => {
  try {
    console.log('Iniciando seeding (IF NOT EXISTS)...');
    console.log('Verificando e insertando datos...');
    
    await clientes.up();    
    await categoria.up();      
    await pedido.up();  
    await producto.up();   
    await usuariosAdmin.up(); 

    console.log('Se completaron todos los seeders');
    process.exit(0);
  } catch (error) {
    console.error('Error', error);
    process.exit(1);
  }
};

runSeeds();