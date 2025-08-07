const connectDB = require('../config/database');
const { User, Post } = require('../models');

async function resetDatabase() {
  try {
    console.log('🔄 Reseteando base de datos...');
    
    // Conectar a MongoDB
    await connectDB();
    console.log('✅ Conectado a MongoDB');
    
    // Eliminar todas las colecciones
    await User.deleteMany({});
    await Post.deleteMany({});
    console.log('✅ Colecciones limpiadas');
    
    console.log('🎉 Base de datos reseteada correctamente');
    console.log('⚠️  ADVERTENCIA: Todos los datos han sido eliminados');
    process.exit(0);
  } catch (error) {
    console.error('❌ Error reseteando la base de datos:', error);
    process.exit(1);
  }
}

resetDatabase(); 