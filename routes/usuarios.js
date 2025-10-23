const router = require('express').Router();
const { Usuario } = require('../models');
const asyncHandler = require('express-async-handler');

// SELECT (GET All)
router.get('/', asyncHandler(async (req, res) => {
  const usuarios = await Usuario.findAll();
  res.status(200).json(usuarios);
}));

// SELECT (GET by ID)
router.get('/:id', asyncHandler(async (req, res) => {
  const { id } = req.params;
  const usuario = await Usuario.findByPk(id);
  if (!usuario) {
    return res.status(404).json({ message: 'Usuário não encontrado' });
  }
  res.status(200).json(usuario);
}));

// INSERT (POST)
router.post('/', asyncHandler(async (req, res) => {
  // ATENÇÃO: Adicionar hash de senha em produção!
  const novoUsuario = await Usuario.create(req.body);
  res.status(201).json(novoUsuario);
}));

// UPDATE (PUT)
router.put('/:id', asyncHandler(async (req, res) => {
  const { id } = req.params;
  const [updated] = await Usuario.update(req.body, {
    where: { id_usuario: id }
  });
  if (updated) {
    const usuarioAtualizado = await Usuario.findByPk(id);
    res.status(200).json(usuarioAtualizado);
  } else {
    res.status(404).json({ message: 'Usuário não encontrado' });
  }
}));

module.exports = router;