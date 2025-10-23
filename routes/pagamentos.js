const router = require('express').Router();
const { Pagamento } = require('../models');
const asyncHandler = require('express-async-handler');

// SELECT (GET All)
router.get('/', asyncHandler(async (req, res) => {
  const pagamentos = await Pagamento.findAll();
  res.status(200).json(pagamentos);
}));

// SELECT (GET by ID)
router.get('/:id', asyncHandler(async (req, res) => {
  const { id } = req.params;
  const pagamento = await Pagamento.findByPk(id);
  if (!pagamento) {
    return res.status(404).json({ message: 'Pagamento não encontrado' });
  }
  res.status(200).json(pagamento);
}));

// INSERT (POST)
router.post('/', asyncHandler(async (req, res) => {
  // ATENÇÃO: Adicionar hash de senha em produção!
  const novoPagamento = await Pagamento.create(req.body);
  res.status(201).json(novoPagamento);
}));

// UPDATE (PUT)
router.put('/:id', asyncHandler(async (req, res) => {
  const { id } = req.params;
  const [updated] = await Pagamento.update(req.body, {
    where: { id_pagamento: id }
  });
  if (updated) {
    const pagamentoAtualizado = await Pagamento.findByPk(id);
    res.status(200).json(pagamentoAtualizado);
  } else {
    res.status(404).json({ message: 'Pagamento não encontrado' });
  }
}));

module.exports = router;