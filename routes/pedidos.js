const router = require('express').Router();
const { Pedido } = require('../models');
const asyncHandler = require('express-async-handler');

// SELECT (GET All)
router.get('/', asyncHandler(async (req, res) => {
  const pedidos = await Pedido.findAll();
  res.status(200).json(pedidos);
}));

// SELECT (GET by ID)
router.get('/:id', asyncHandler(async (req, res) => {
  const { id } = req.params;
  const pedido = await Pedido.findByPk(id);
  if (!pedido) {
    return res.status(404).json({ message: 'Pedido não encontrado' });
  }
  res.status(200).json(pedido);
}));

// INSERT (POST)
router.post('/', asyncHandler(async (req, res) => {
  // ATENÇÃO: Adicionar hash de senha em produção!
  const novoPedido = await Pedido.create(req.body);
  res.status(201).json(novoPedido);
}));

// UPDATE (PUT)
router.put('/:id', asyncHandler(async (req, res) => {
  const { id } = req.params;
  const [updated] = await Pedido.update(req.body, {
    where: { id_pedido: id }
  });
  if (updated) {
    const pedidoAtualizado = await Pedido.findByPk(id);
    res.status(200).json(pedidoAtualizado);
  } else {
    res.status(404).json({ message: 'Pedido não encontrado' });
  }
}));

module.exports = router;