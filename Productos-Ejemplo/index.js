require('dotenv').config();
const express = require('express');
const cors = require('cors');
const productosRoutes = require('./routes/productos.routes');

const app = express();
app.use(cors());
app.use(express.json());

app.use('/productos', productosRoutes);

app.listen(process.env.PORT, () => {
  console.log(`Servidor funcionando en puerto ${process.env.PORT}`);
});
