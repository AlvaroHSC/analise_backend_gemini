const router = require('express').Router();
const { Endereco } = require('../models');
const asyncHandler = require('express-async-handler');

// SELECT (GET All)
router.get('/', asyncHandler(async (req, res) => {
  const enderecos = await Endereco.findAll();
  res.status(200).json(enderecos);
}));

// SELECT (GET by ID)
router.get('/:id', asyncHandler(async (req, res) => {
  const { id } = req.params;
  const endereco = await Endereco.findByPk(id);
  if (!endereco) {
    return res.status(404).json({ message: 'Endereços não encontrado' });
  }
  res.status(200).json(endereco);
}));

// INSERT (POST)
router.post('/', asyncHandler(async (req, res) => {
  // ATENÇÃO: Adicionar hash de senha em produção!
  const novoEndereco = await Endereco.create(req.body);
  res.status(201).json(novoEndereco);
}));

// UPDATE (PUT)
router.put('/:id', asyncHandler(async (req, res) => {
  const { id } = req.params;
  const [updated] = await Endereco.update(req.body, {
    where: { id_endereco: id }
  });
  if (updated) {
    const enderecoAtualizado = await Endereco.findByPk(id);
    res.status(200).json(enderecoAtualizado);
  } else {
    res.status(404).json({ message: 'Endereços não encontrado' });
  }
}));

module.exports = router;