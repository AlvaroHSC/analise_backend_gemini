const router = require('express').Router();
const { Categoria } = require('../models');
const asyncHandler = require('express-async-handler');

// SELECT (GET All)
router.get('/', asyncHandler(async (req, res) => {
  const items = await Categoria.findAll();
  res.status(200).json(items);
}));

// SELECT (GET by ID)
router.get('/:id', asyncHandler(async (req, res) => {
  const { id } = req.params;
  const item = await Categoria.findByPk(id);
  if (!item) {
    return res.status(404).json({ message: 'Item não encontrado' });
  }
  res.status(200).json(item);
}));

// INSERT (POST)
router.post('/', asyncHandler(async (req, res) => {
  const novoItem = await Categoria.create(req.body);
  res.status(201).json(novoItem);
}));

// UPDATE (PUT)
router.put('/:id', asyncHandler(async (req, res) => {
  const { id } = req.params;
  const [updated] = await Categoria.update(req.body, {
    where: { id_categoria: id } // Mude o ID aqui
  });
  if (updated) {
    const itemAtualizado = await Categoria.findByPk(id);
    res.status(200).json(itemAtualizado);
  } else {
    res.status(404).json({ message: 'Item não encontrado' });
  }
}));

module.exports = router;