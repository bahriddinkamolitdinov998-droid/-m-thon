const express = require('express');
const { connect } = require('mongoose');
const cors = require('cors');
const swaggerJsDoc = require('swagger-jsdoc');
const swaggerUi = require('swagger-ui-express');
require('dotenv').config();
const dns = require('dns');
dns.setServers(['8.8.8.8', '1.1.1.1']);



const app = express();

// Middleware
app.use(express.json());
app.use(
  cors({
    origin: ['http://localhost:3000', 'http://localhost:3001'],
  })
);

// Database connection
async function connectToDB() {
  try {
    await connect(process.env.MONGO_URL);
    console.log('MongoDB is connected');
  } catch (error) {
    console.error('MongoDB connection error:', error.message);
  }
}

connectToDB();

// Routes
const { users } = require('./routes/userRoute.js');
app.use('/users', users);

const { category } = require('./routes/categoryRoute.js');
app.use('/categories', category);

const { brand } = require('./routes/brandRoute.js');
app.use('/brands', brand);

const { product } = require('./routes/productRoute.js');
app.use('/products', product);

const { address } = require('./routes/addressRoute.js');
app.use('/addresses', address);

const { review } = require('./routes/reviewRoute.js');
app.use('/reviews', review);

const { cartItem } = require('./routes/cartItemRoute.js');
app.use('/cart-items', cartItem);

const { coupon } = require('./routes/couponRoute.js');
app.use('/coupons', coupon);

const { order } = require('./routes/orderRoute.js');
app.use('/orders', order);

const { orderItem } = require('./routes/orderItemRoute.js');
app.use('/order-items', orderItem);

const { payment } = require('./routes/paymentRoute.js');
app.use('/payments', payment);

const { tag } = require('./routes/tagRoute.js');
app.use('/tags', tag);

const { productTag } = require('./routes/productTagRoute.js');
app.use('/product-tags', productTag);

const { warehouse } = require('./routes/warehouseRoute.js');
app.use('/warehouses', warehouse);

const { inventory } = require('./routes/inventoryRoute.js');
app.use('/inventory', inventory);

// Swagger setup
const swaggerOptions = {
  swaggerDefinition: {
    openapi: '3.0.0',
    info: {
      title: 'Express API with Swagger',
      version: '1.0.0',
      description: 'API documentation using Swagger',
    },

    servers: [
      {
        url: 'http://localhost:3000',
      },
    ],
  },
  apis: [__dirname + '/routes/*.js'],
};

const swaggerDocs = swaggerJsDoc(swaggerOptions);
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerDocs));

// Server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server is running at http://localhost:${PORT}`);
  console.log(`Swagger docs  at http://localhost:${PORT}/api-docs`);
});
