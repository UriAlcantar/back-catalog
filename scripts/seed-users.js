const connectDB = require('../config/database');
const { User } = require('../models');

const usersData = [
  {
    username: 'admin',
    email: 'admin@example.com',
    password: 'admin123',
    firstName: 'Administrador',
    lastName: 'Sistema',
    isActive: true
  },
  {
    username: 'juan.perez',
    email: 'juan.perez@example.com',
    password: 'password123',
    firstName: 'Juan',
    lastName: 'Pérez',
    isActive: true
  },
  {
    username: 'maria.garcia',
    email: 'maria.garcia@example.com',
    password: 'password123',
    firstName: 'María',
    lastName: 'García',
    isActive: true
  },
  {
    username: 'carlos.rodriguez',
    email: 'carlos.rodriguez@example.com',
    password: 'password123',
    firstName: 'Carlos',
    lastName: 'Rodríguez',
    isActive: true
  },
  {
    username: 'ana.lopez',
    email: 'ana.lopez@example.com',
    password: 'password123',
    firstName: 'Ana',
    lastName: 'López',
    isActive: true
  }
];

async function seedUsers() {
  try {
    console.log('🔄 Conectando a la base de datos...');
    await connectDB();
    console.log('✅ Conectado a MongoDB');

    console.log('🔄 Verificando si ya existen usuarios...');
    const existingUsers = await User.countDocuments();
    
    if (existingUsers > 0) {
      console.log('⚠️  Ya existen usuarios en la base de datos');
      console.log('💡 Usa "npm run reset-db" para limpiar la base de datos antes de insertar');
      process.exit(0);
    }

    console.log('🔄 Insertando usuarios de prueba...');
    
    const createdUsers = await User.insertMany(usersData);
    
    console.log(`✅ ${createdUsers.length} usuarios creados exitosamente:`);
    
    createdUsers.forEach((user, index) => {
      console.log(`${index + 1}. ${user.firstName} ${user.lastName} (${user.username})`);
    });
    
    console.log('\n🎉 Usuarios de prueba creados correctamente');
    console.log('💡 Ahora puedes crear posts usando estos usuarios');
    
    process.exit(0);
  } catch (error) {
    console.error('❌ Error creando usuarios de prueba:', error);
    process.exit(1);
  }
}

seedUsers(); 