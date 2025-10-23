const router = require('express').Router();
const { ItemPedido } = require('../models');
const asyncHandler = require('express-async-handler');

// SELECT (GET All)
router.get('/', asyncHandler(async (req, res) => {
  const itemPedidos = await ItemPedido.findAll();
  res.status(200).json(itemPedidos);
}));

// SELECT (GET by ID)
router.get('/:id', asyncHandler(async (req, res) => {
  const { id } = req.params;
  const itemPedido = await ItemPedido.findByPk(id);
  if (!itemPedido) {
    return res.status(404).json({ message: 'Item Pedido não encontrado' });
  }
  res.status(200).json(itemPedido);
}));

// INSERT (POST)
router.post('/', asyncHandler(async (req, res) => {
  // ATENÇÃO: Adicionar hash de senha em produção!
  const novoItemPedido = await ItemPedido.create(req.body);
  res.status(201).json(novoItemPedido);
}));

// UPDATE (PUT)
router.put('/:id', asyncHandler(async (req, res) => {
  const { id } = req.params;
  const [updated] = await ItemPedido.update(req.body, {
    where: { id_item: id }
  });
  if (updated) {
    const itemPedidoAtualizado = await ItemPedido.findByPk(id);
    res.status(200).json(itemPedidoAtualizado);
  } else {
    res.status(404).json({ message: 'Item Pedido não encontrado' });
  }
}));

module.exports = router;