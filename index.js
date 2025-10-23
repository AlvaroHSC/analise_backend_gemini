require('dotenv').config();
const express = require('express');
const errorHandler = require('./middleware/errorHandler');
const db = require('./models'); // Importa o index.js dos models

const app = express();
const port = process.env.PORT || 3000;

// Middlewares
app.use(express.json());

// Importar Rotas
const usuariosRoutes = require('./routes/usuarios');
const enderecosRoutes = require('./routes/enderecos');
const categoriasRoutes = require('./routes/categorias');
const produtosRoutes = require('./routes/produtos');
const carrinhosRoutes = require('./routes/carrinhos');
const itensCarrinhoRoutes = require('./routes/itensCarrinho');
const pedidosRoutes = require('./routes/pedidos');
const itensPedidoRoutes = require('./routes/itensPedido');
const pagamentosRoutes = require('./routes/pagamentos');
const fornecedoresRoutes = require('./routes/fornecedores');
const produtosFornecedoresRoutes = require('./routes/produtosFornecedores');
const avaliacoesRoutes = require('./routes/avaliacoes');

// Montar Rotas
app.use('/api/usuarios', usuariosRoutes);
app.use('/api/enderecos', enderecosRoutes);
app.use('/api/categorias', categoriasRoutes);
app.use('/api/produtos', produtosRoutes);
app.use('/api/carrinhos', carrinhosRoutes);
app.use('/api/itens-carrinho', itensCarrinhoRoutes);
app.use('/api/pedidos', pedidosRoutes);
app.use('/api/itens-pedido', itensPedidoRoutes);
app.use('/api/pagamentos', pagamentosRoutes);
app.use('/api/fornecedores', fornecedoresRoutes);
app.use('/api/produtos-fornecedores', produtosFornecedoresRoutes);
app.use('/api/avaliacoes', avaliacoesRoutes);

// Middleware de Tratamento de Erros
app.use(errorHandler);

// Sincronizar banco de dados e iniciar servidor
db.sequelize.sync().then(() => {
  app.listen(port, () => {
    console.log(`Servidor rodando na porta ${port}`);
    console.log('Banco de dados conectado e sincronizado.');
  });
}).catch((err) => {
  console.error('Não foi possível conectar ao banco de dados:', err);
});