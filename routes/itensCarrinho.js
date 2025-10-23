const router = require('express').Router();
const { ItemCarrinho } = require('../models');
const asyncHandler = require('express-async-handler');

// SELECT (GET All)
router.get('/', asyncHandler(async (req, res) => {
  const itemCarrinhos = await ItemCarrinho.findAll();
  res.status(200).json(itemCarrinhos);
}));

// SELECT (GET by ID)
router.get('/:id', asyncHandler(async (req, res) => {
  const { id } = req.params;
  const itemCarrinho = await ItemCarrinho.findByPk(id);
  if (!itemCarrinho) {
    return res.status(404).json({ message: 'Item Carrinho não encontrado' });
  }
  res.status(200).json(itemCarrinho);
}));

// INSERT (POST)
router.post('/', asyncHandler(async (req, res) => {
  // ATENÇÃO: Adicionar hash de senha em produção!
  const novoItemCarrinho = await ItemCarrinho.create(req.body);
  res.status(201).json(novoItemCarrinho);
}));

// UPDATE (PUT)
router.put('/:id', asyncHandler(async (req, res) => {
  const { id } = req.params;
  const [updated] = await ItemCarrinho.update(req.body, {
    where: { id_item: id }
  });
  if (updated) {
    const itemCarrinhoAtualizado = await ItemCarrinho.findByPk(id);
    res.status(200).json(itemCarrinhoAtualizado);
  } else {
    res.status(404).json({ message: 'Item Carrinho não encontrado' });
  }
}));

module.exports = router;