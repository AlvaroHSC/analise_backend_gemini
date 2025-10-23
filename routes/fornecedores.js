const router = require('express').Router();
const { Fornecedor } = require('../models');
const asyncHandler = require('express-async-handler');

// SELECT (GET All)
router.get('/', asyncHandler(async (req, res) => {
  const fornecedores = await Fornecedor.findAll();
  res.status(200).json(fornecedores);
}));

// SELECT (GET by ID)
router.get('/:id', asyncHandler(async (req, res) => {
  const { id } = req.params;
  const fornecedor = await Fornecedor.findByPk(id);
  if (!fornecedor) {
    return res.status(404).json({ message: 'Fornecedores não encontrado' });
  }
  res.status(200).json(fornecedor);
}));

// INSERT (POST)
router.post('/', asyncHandler(async (req, res) => {
  // ATENÇÃO: Adicionar hash de senha em produção!
  const novoFornecedor = await Fornecedor.create(req.body);
  res.status(201).json(novoFornecedor);
}));

// UPDATE (PUT)
router.put('/:id', asyncHandler(async (req, res) => {
  const { id } = req.params;
  const [updated] = await Fornecedor.update(req.body, {
    where: { id_fornecedor: id }
  });
  if (updated) {
    const fornecedorAtualizado = await Fornecedor.findByPk(id);
    res.status(200).json(fornecedorAtualizado);
  } else {
    res.status(404).json({ message: 'Fornecedores não encontrado' });
  }
}));

module.exports = router;