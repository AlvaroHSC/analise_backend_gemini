const router = require('express').Router();
const { Avaliacao } = require('../models');
const asyncHandler = require('express-async-handler');

// SELECT (GET All)
router.get('/', asyncHandler(async (req, res) => {
  const Avaliacaos = await Avaliacao.findAll();
  res.status(200).json(Avaliacaos);
}));

// SELECT (GET by ID)
router.get('/:id', asyncHandler(async (req, res) => {
  const { id } = req.params;
  const avaliacao = await Avaliacao.findByPk(id);
  if (!avaliacao) {
    return res.status(404).json({ message: 'Avaliação não encontrado' });
  }
  res.status(200).json(avaliacao);
}));

// INSERT (POST)
router.post('/', asyncHandler(async (req, res) => {
  // ATENÇÃO: Adicionar hash de senha em produção!
  const novoAvaliacao = await Avaliacao.create(req.body);
  res.status(201).json(novoAvaliacao);
}));

// UPDATE (PUT)
router.put('/:id', asyncHandler(async (req, res) => {
  const { id } = req.params;
  const [updated] = await Avaliacao.update(req.body, {
    where: { id_avaliacao: id }
  });
  if (updated) {
    const avaliacaoAtualizado = await Avaliacao.findByPk(id);
    res.status(200).json(avaliacaoAtualizado);
  } else {
    res.status(404).json({ message: 'Avaliação não encontrado' });
  }
}));

module.exports = router;