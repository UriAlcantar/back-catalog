const connectDB = require('../config/database');

async function setupDatabase() {
  try {
    console.log('🔄 Configurando base de datos...');
    
    // Conectar a MongoDB
    await connectDB();
    console.log('✅ Conectado a MongoDB');
    
    console.log('🎉 Base de datos configurada correctamente');
    console.log('💡 MongoDB no requiere sincronización de esquemas como SQL');
    process.exit(0);
  } catch (error) {
    console.error('❌ Error configurando la base de datos:', error);
    process.exit(1);
  }
}

setupDatabase(); 