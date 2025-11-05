require('dotenv').config();
const express = require('express');
const sequelize = require('./config/database');
const Pedido = require('./models/pedido');

const app = express();
app.use(express.json());

// Sync DB
async function initDb() {
  try {
    await sequelize.authenticate();
    await sequelize.sync(); // create table if not exists
    console.log('Database connected and synced');
  } catch (err) {
    console.error('Unable to connect to DB:', err);
    process.exit(1);
  }
}

// Routes
app.get('/', (req, res) => res.json({ msg: 'API de Pedidos. Use /pedidos' }));

// Mount pedidos routes
const pedidosRouter = require('./routes/pedidos');
app.use('/pedidos', pedidosRouter);

const PORT = process.env.PORT || 3000;

initDb().then(() => {
  app.listen(PORT, () => console.log(`Server listening on port ${PORT}`));
});
