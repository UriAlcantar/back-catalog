const swaggerJsdoc = require('swagger-jsdoc');

const options = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'Blog API',
      version: '1.0.0',
      description: 'API REST para un sistema de blog con usuarios y posts usando MongoDB',
      contact: {
        name: 'API Support',
        email: 'support@blogapi.com'
      },
      license: {
        name: 'MIT',
        url: 'https://opensource.org/licenses/MIT'
      }
    },
    servers: [
      {
        url: 'http://localhost:3000',
        description: 'Servidor de desarrollo'
      }
    ],
    components: {
      schemas: {
        User: {
          type: 'object',
          properties: {
            _id: {
              type: 'string',
              description: 'ID único del usuario (MongoDB ObjectId)'
            },
            username: {
              type: 'string',
              description: 'Nombre de usuario único'
            },
            email: {
              type: 'string',
              format: 'email',
              description: 'Email del usuario'
            },
            firstName: {
              type: 'string',
              description: 'Nombre del usuario'
            },
            lastName: {
              type: 'string',
              description: 'Apellido del usuario'
            },
            isActive: {
              type: 'boolean',
              description: 'Estado activo del usuario'
            },
            createdAt: {
              type: 'string',
              format: 'date-time',
              description: 'Fecha de creación'
            },
            updatedAt: {
              type: 'string',
              format: 'date-time',
              description: 'Fecha de última actualización'
            }
          }
        },
        Post: {
          type: 'object',
          properties: {
            _id: {
              type: 'string',
              description: 'ID único del post (MongoDB ObjectId)'
            },
            title: {
              type: 'string',
              description: 'Título del post'
            },
            content: {
              type: 'string',
              description: 'Contenido del post'
            },
            userId: {
              type: 'string',
              description: 'ID del usuario que creó el post (MongoDB ObjectId)'
            },
            isPublished: {
              type: 'boolean',
              description: 'Estado de publicación del post'
            },
            publishedAt: {
              type: 'string',
              format: 'date-time',
              description: 'Fecha de publicación'
            },
            createdAt: {
              type: 'string',
              format: 'date-time',
              description: 'Fecha de creación'
            },
            updatedAt: {
              type: 'string',
              format: 'date-time',
              description: 'Fecha de última actualización'
            },
            user: {
              $ref: '#/components/schemas/User'
            }
          }
        },
        Error: {
          type: 'object',
          properties: {
            error: {
              type: 'string',
              description: 'Mensaje de error'
            },
            details: {
              type: 'array',
              items: {
                type: 'string'
              },
              description: 'Detalles del error'
            }
          }
        },
        PaginatedResponse: {
          type: 'object',
          properties: {
            posts: {
              type: 'array',
              items: {
                $ref: '#/components/schemas/Post'
              }
            },
            total: {
              type: 'integer',
              description: 'Total de registros'
            },
            currentPage: {
              type: 'integer',
              description: 'Página actual'
            },
            totalPages: {
              type: 'integer',
              description: 'Total de páginas'
            }
          }
        }
      },
      securitySchemes: {
        // Aquí puedes agregar esquemas de autenticación si los implementas
      }
    }
  },
  apis: ['./routes/*.js'] // Archivos donde buscar documentación
};

const specs = swaggerJsdoc(options);

module.exports = specs; 