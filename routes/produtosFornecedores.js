const router = require('express').Router();
const { ProdutoFornecedor } = require('../models');
const asyncHandler = require('express-async-handler');

// SELECT (GET All)
router.get('/', asyncHandler(async (req, res) => {
  const produtoFornecedores = await ProdutoFornecedor.findAll();
  res.status(200).json(produtoFornecedores);
}));

// SELECT (GET by ID)
router.get('/:id', asyncHandler(async (req, res) => {
  const { id } = req.params;
  const produtoFornecedor = await ProdutoFornecedor.findByPk(id);
  if (!produtoFornecedor) {
    return res.status(404).json({ message: 'Produtos Fornecedores não encontrado' });
  }
  res.status(200).json(produtoFornecedor);
}));

// INSERT (POST)
router.post('/', asyncHandler(async (req, res) => {
  // ATENÇÃO: Adicionar hash de senha em produção!
  const novoProdutoFornecedor = await ProdutoFornecedor.create(req.body);
  res.status(201).json(novoProdutoFornecedor);
}));

// UPDATE (PUT) -- RESPOSTA DA IA: o update é mais complexo aqui, talvez baste POST e GET)
// router.put('/:id', asyncHandler(async (req, res) => {
//   const { id } = req.params;
//   const [updated] = await ProdutoFornecedor.update(req.body, {
//     where: { id_usuario: id }
//   });
//   if (updated) {
//     const produtoFornecedorAtualizado = await ProdutoFornecedor.findByPk(id);
//     res.status(200).json(produtoFornecedorAtualizado);
//   } else {
//     res.status(404).json({ message: 'Produtos Fornecedores não encontrado' });
//   }
// }));

module.exports = router;