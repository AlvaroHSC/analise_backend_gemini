const router = require('express').Router();
const { Carrinho } = require('../models');
const asyncHandler = require('express-async-handler');

// SELECT (GET All)
router.get('/', asyncHandler(async (req, res) => {
  const carrinhos = await Carrinho.findAll();
  res.status(200).json(carrinhos);
}));

// SELECT (GET by ID)
router.get('/:id', asyncHandler(async (req, res) => {
  const { id } = req.params;
  const carrinho = await Carrinho.findByPk(id);
  if (!carrinho) {
    return res.status(404).json({ message: 'Carrinho não encontrado' });
  }
  res.status(200).json(carrinho);
}));

// INSERT (POST)
router.post('/', asyncHandler(async (req, res) => {
  // ATENÇÃO: Adicionar hash de senha em produção!
  const novoCarrinho = await Carrinho.create(req.body);
  res.status(201).json(novoCarrinho);
}));

// UPDATE (PUT)
router.put('/:id', asyncHandler(async (req, res) => {
  const { id } = req.params;
  const [updated] = await Carrinho.update(req.body, {
    where: { id_carrinho: id }
  });
  if (updated) {
    const carrinhoAtualizado = await Carrinho.findByPk(id);
    res.status(200).json(carrinhoAtualizado);
  } else {
    res.status(404).json({ message: 'Carrinho não encontrado' });
  }
}));

module.exports = router;