import swaggerJsdoc from 'swagger-jsdoc';

const options = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'Ecommerce API Documentation',
      version: '1.0.0',
      description: 'توثيق احترافي وشامل لجميع مسارات المتجر الإلكتروني - نظام الفئات، المستخدمين، والطلبات',
    },
    servers: [
      {
        url: 'http://localhost:5000',
        description: 'Server المحلي',
      },
    ],
    components: {
      securitySchemes: {
        bearerAuth: {
          type: 'http',
          scheme: 'bearer',
          bearerFormat: 'JWT',
        },
      },
      schemas: {
        User: {
          type: 'object',
          properties: {
            _id: { type: 'string', example: '65f123abc...' },
            name: { type: 'string', example: 'Alaa Mohamed' },
            email: { type: 'string', format: 'email', example: 'alaa@example.com' },
            isAdmin: { type: 'boolean', example: false },
          },
        },
        Category: {
          type: 'object',
          required: ['name'],
          properties: {
            _id: { type: 'string', example: '65f456def...' },
            name: { type: 'string', example: 'Electronics' },
            description: { type: 'string', example: 'جميع الأجهزة الإلكترونية والتقنية' },
            image: { type: 'string', example: '/uploads/electronics.jpg' },
          },
        },
        Product: {
          type: 'object',
          required: ['name', 'price', 'description', 'image', 'category', 'countInStock'],
          properties: {
            _id: { type: 'string', example: '65f789ghi...' },
            name: { type: 'string', example: 'هاتف سامسونج S24 Ultra' },
            price: { type: 'number', example: 45000 },
            description: { type: 'string', example: 'أحدث هاتف سامسونج مع قلم S-Pen' },
            image: { type: 'string', example: '/uploads/s24.jpg' },
            category: { 
                type: 'string', 
                description: 'ID الخاص بالقسم (Category ID)',
                example: '65f456def...' 
            },
            countInStock: { type: 'number', example: 15 },
          },
        },
        Order: {
          type: 'object',
          required: ['orderItems', 'totalPrice'],
          properties: {
            orderItems: {
              type: 'array',
              items: {
                type: 'object',
                properties: {
                  name: { type: 'string' },
                  qty: { type: 'number' },
                  image: { type: 'string' },
                  price: { type: 'number' },
                  product: { type: 'string', description: 'ID المنتج' }
                }
              }
            },
            shippingAddress: {
              type: 'object',
              properties: {
                address: { type: 'string' },
                city: { type: 'string' },
                postalCode: { type: 'string' },
                country: { type: 'string' }
              }
            },
            totalPrice: { type: 'number', example: 45000 },
            isPaid: { type: 'boolean', example: false },
            isDelivered: { type: 'boolean', example: false },
          }
        },
      },
    },
    security: [{ bearerAuth: [] }],
  },
  apis: ['./router/*.js'], 
};

const specs = swaggerJsdoc(options);
export default specs;