const connectDB = require('../config/database');
const { User, Post } = require('../models');

const postsData = [
  {
    title: 'Mi primer post',
    content: 'Este es mi primer post en el blog. ¡Estoy muy emocionado de compartir mis pensamientos con todos ustedes!',
    isPublished: true
  },
  {
    title: 'Reflexiones sobre la tecnología',
    content: 'La tecnología avanza a pasos agigantados. Es fascinante ver cómo cambia nuestro mundo día a día.',
    isPublished: true
  },
  {
    title: 'Receta de cocina fácil',
    content: 'Hoy les comparto una receta súper fácil que aprendí de mi abuela. Es perfecta para principiantes en la cocina.',
    isPublished: false
  },
  {
    title: 'Viajes y aventuras',
    content: 'Los viajes nos enseñan más sobre nosotros mismos que cualquier libro. Cada destino tiene algo único que ofrecer.',
    isPublished: true
  },
  {
    title: 'Aprendiendo programación',
    content: 'La programación es como aprender un nuevo idioma. Al principio es difícil, pero con práctica todo se vuelve más claro.',
    isPublished: true
  },
  {
    title: 'Música y emociones',
    content: 'La música tiene el poder de transportarnos a diferentes momentos de nuestra vida. Cada canción tiene una historia.',
    isPublished: false
  },
  {
    title: 'Deportes y salud',
    content: 'Mantener una rutina de ejercicios es fundamental para nuestra salud física y mental. ¡Nunca es tarde para empezar!',
    isPublished: true
  },
  {
    title: 'Libros que cambiaron mi vida',
    content: 'Algunos libros tienen el poder de cambiar nuestra perspectiva del mundo. Estos son los que más me impactaron.',
    isPublished: true
  }
];

async function seedPosts() {
  try {
    console.log('🔄 Conectando a la base de datos...');
    await connectDB();
    console.log('✅ Conectado a MongoDB');

    console.log('🔄 Verificando si ya existen posts...');
    const existingPosts = await Post.countDocuments();
    
    if (existingPosts > 0) {
      console.log('⚠️  Ya existen posts en la base de datos');
      console.log('💡 Usa "npm run reset-db" para limpiar la base de datos antes de insertar');
      process.exit(0);
    }

    console.log('🔄 Verificando si existen usuarios...');
    const users = await User.find().limit(5);
    
    if (users.length === 0) {
      console.log('❌ No hay usuarios en la base de datos');
      console.log('💡 Primero ejecuta "npm run seed-users" para crear usuarios');
      process.exit(1);
    }

    console.log('🔄 Insertando posts de prueba...');
    
    const postsToInsert = postsData.map((post, index) => ({
      ...post,
      userId: users[index % users.length]._id
    }));
    
    const createdPosts = await Post.insertMany(postsToInsert);
    
    console.log(`✅ ${createdPosts.length} posts creados exitosamente:`);
    
    createdPosts.forEach((post, index) => {
      const user = users.find(u => u._id.toString() === post.userId.toString());
      console.log(`${index + 1}. "${post.title}" - Por: ${user.firstName} ${user.lastName}`);
    });
    
    console.log('\n🎉 Posts de prueba creados correctamente');
    console.log('💡 Ahora puedes probar la API con estos datos');
    
    process.exit(0);
  } catch (error) {
    console.error('❌ Error creando posts de prueba:', error);
    process.exit(1);
  }
}

seedPosts(); 