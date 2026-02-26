const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

module.exports = {
  listar: async (req, res) => {
    try {
      const productos = await prisma.producto.findMany();
      res.json(productos);
    } catch {
      res.status(500).json({ error: 'Error al listar productos' });
    }
  },

  obtener: async (req, res) => {
    try {
      const id = Number(req.params.id);
      const producto = await prisma.producto.findUnique({ where: { id } });
      if (!producto) return res.status(404).json({ error: 'No encontrado' });
      res.json(producto);
    } catch {
      res.status(500).json({ error: 'Error al obtener producto' });
    }
  },

  crear: async (req, res) => {
    try {
      const { nombre, descripcion, precio, stock } = req.body;
      const nuevo = await prisma.producto.create({
        data: {
          nombre,
          descripcion,
          precio: Number(precio),
          stock: Number(stock)
        }
      });
      res.status(201).json(nuevo);
    } catch {
      res.status(500).json({ error: 'Error al crear producto' });
    }
  },

  actualizar: async (req, res) => {
    try {
      const id = Number(req.params.id);
      const { nombre, descripcion, precio, stock } = req.body;
      const actualizado = await prisma.producto.update({
        where: { id },
        data: {
          nombre,
          descripcion,
          precio: Number(precio),
          stock: Number(stock)
        }
      });
      res.json(actualizado);
    } catch {
      res.status(500).json({ error: 'Error al actualizar producto' });
    }
  },

  eliminar: async (req, res) => {
    try {
      const id = Number(req.params.id);
      await prisma.producto.delete({ where: { id } });
      res.json({ mensaje: 'Producto eliminado' });
    } catch {
      res.status(500).json({ error: 'Error al eliminar producto' });
    }
  }
};
