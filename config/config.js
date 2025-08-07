require('dotenv').config();

module.exports = {
  database: {
    uri: process.env.MONGODB_URI || 'mongodb://localhost:27017/blog-api',
    options: {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    }
  },
  server: {
    port: process.env.PORT || 3000,
    nodeEnv: process.env.NODE_ENV || 'development'
  }
}; 