const express = require('express');
const router = express.Router();
const Pedido = require('../models/pedido');

// GET /pedidos
router.get('/', async (req, res) => {
  try {
    const pedidos = await Pedido.findAll();
    res.json(pedidos);
  } catch (err) {
    res.status(500).json({ error: 'Error al obtener pedidos' });
  }
});

// GET /pedidos/:id
router.get('/:id', async (req, res) => {
  try {
    const pedido = await Pedido.findByPk(req.params.id);
    if (!pedido) return res.status(404).json({ error: 'Pedido no encontrado' });
    res.json(pedido);
  } catch (err) {
    res.status(500).json({ error: 'Error al obtener pedido' });
  }
});

// POST /pedidos
router.post('/', async (req, res) => {
  try {
    const { cliente, producto, cantidad, precio_unitario } = req.body;
    if (!cliente || !producto || cantidad == null || precio_unitario == null) {
      return res.status(400).json({ error: 'Faltan campos obligatorios' });
    }

    const pedido = await Pedido.create({ cliente, producto, cantidad, precio_unitario });
    res.status(201).json(pedido);
  } catch (err) {
    if (err.name === 'SequelizeValidationError') {
      return res.status(400).json({ error: err.errors.map(e => e.message) });
    }
    console.error(err);
    res.status(500).json({ error: 'Error al crear pedido' });
  }
});

// PUT /pedidos/:id
router.put('/:id', async (req, res) => {
  try {
    const pedido = await Pedido.findByPk(req.params.id);
    if (!pedido) return res.status(404).json({ error: 'Pedido no encontrado' });

    const { cliente, producto, cantidad, precio_unitario } = req.body;
    if (cliente !== undefined) pedido.cliente = cliente;
    if (producto !== undefined) pedido.producto = producto;
    if (cantidad !== undefined) pedido.cantidad = cantidad;
    if (precio_unitario !== undefined) pedido.precio_unitario = precio_unitario;

    await pedido.save();
    res.json(pedido);
  } catch (err) {
    if (err.name === 'SequelizeValidationError') {
      return res.status(400).json({ error: err.errors.map(e => e.message) });
    }
    res.status(500).json({ error: 'Error al actualizar pedido' });
  }
});

// DELETE /pedidos/:id
router.delete('/:id', async (req, res) => {
  try {
    const deleted = await Pedido.destroy({ where: { id: req.params.id } });
    if (!deleted) return res.status(404).json({ error: 'Pedido no encontrado' });
    res.status(204).send();
  } catch (err) {
    res.status(500).json({ error: 'Error al eliminar pedido' });
  }
});

module.exports = router;
