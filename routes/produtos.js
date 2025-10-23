const router = require('express').Router();
const { Produto } = require('../models');
const asyncHandler = require('express-async-handler');

// SELECT (GET All)
router.get('/', asyncHandler(async (req, res) => {
  const produtos = await Produto.findAll();
  res.status(200).json(produtos);
}));

// SELECT (GET by ID)
router.get('/:id', asyncHandler(async (req, res) => {
  const { id } = req.params;
  const produto = await Produto.findByPk(id);
  if (!produto) {
    return res.status(404).json({ message: 'Produto não encontrado' });
  }
  res.status(200).json(produto);
}));

// INSERT (POST)
router.post('/', asyncHandler(async (req, res) => {
  // ATENÇÃO: Adicionar hash de senha em produção!
  const novoProduto = await Produto.create(req.body);
  res.status(201).json(novoProduto);
}));

// UPDATE (PUT)
router.put('/:id', asyncHandler(async (req, res) => {
  const { id } = req.params;
  const [updated] = await Produto.update(req.body, {
    where: { id_produto: id }
  });
  if (updated) {
    const produtoAtualizado = await Produto.findByPk(id);
    res.status(200).json(produtoAtualizado);
  } else {
    res.status(404).json({ message: 'Produto não encontrado' });
  }
}));

module.exports = router;