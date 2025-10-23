const { Sequelize, DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const db = {};

db.Sequelize = Sequelize;
db.sequelize = sequelize;

// Importação dos modelos
db.Usuario = require('./usuario.js')(sequelize, DataTypes);
db.Endereco = require('./endereco.js')(sequelize, DataTypes);
db.Categoria = require('./categoria.js')(sequelize, DataTypes);
db.Produto = require('./produto.js')(sequelize, DataTypes);
db.Carrinho = require('./carrinho.js')(sequelize, DataTypes);
db.ItemCarrinho = require('./itemCarrinho.js')(sequelize, DataTypes);
db.Pedido = require('./pedido.js')(sequelize, DataTypes);
db.ItemPedido = require('./itemPedido.js')(sequelize, DataTypes);
db.Pagamento = require('./pagamento.js')(sequelize, DataTypes);
db.Fornecedor = require('./fornecedor.js')(sequelize, DataTypes);
db.ProdutoFornecedor = require('./produtoFornecedor.js')(sequelize, DataTypes);
db.Avaliacao = require('./avaliacao.js')(sequelize, DataTypes);

// Definição das Associações

// Usuario <-> Endereco (1:N)
db.Usuario.hasMany(db.Endereco, { foreignKey: 'id_usuario' });
db.Endereco.belongsTo(db.Usuario, { foreignKey: 'id_usuario' });

// Usuario <-> Carrinho (1:N) - (Assumindo 1 carrinho ativo por usuário, mas o schema permite N)
db.Usuario.hasMany(db.Carrinho, { foreignKey: 'id_usuario' });
db.Carrinho.belongsTo(db.Usuario, { foreignKey: 'id_usuario' });

// Usuario <-> Pedido (1:N)
db.Usuario.hasMany(db.Pedido, { foreignKey: 'id_usuario' });
db.Pedido.belongsTo(db.Usuario, { foreignKey: 'id_usuario' });

// Usuario <-> Avaliacao (1:N)
db.Usuario.hasMany(db.Avaliacao, { foreignKey: 'id_usuario' });
db.Avaliacao.belongsTo(db.Usuario, { foreignKey: 'id_usuario' });

// Categoria <-> Produto (1:N)
db.Categoria.hasMany(db.Produto, { foreignKey: 'id_categoria' });
db.Produto.belongsTo(db.Categoria, { foreignKey: 'id_categoria' });

// Produto <-> Avaliacao (1:N)
db.Produto.hasMany(db.Avaliacao, { foreignKey: 'id_produto' });
db.Avaliacao.belongsTo(db.Produto, { foreignKey: 'id_produto' });

// Carrinho <-> ItemCarrinho (1:N)
db.Carrinho.hasMany(db.ItemCarrinho, { foreignKey: 'id_carrinho' });
db.ItemCarrinho.belongsTo(db.Carrinho, { foreignKey: 'id_carrinho' });

// Produto <-> ItemCarrinho (1:N)
db.Produto.hasMany(db.ItemCarrinho, { foreignKey: 'id_produto' });
db.ItemCarrinho.belongsTo(db.Produto, { foreignKey: 'id_produto' });

// Pedido <-> ItemPedido (1:N)
db.Pedido.hasMany(db.ItemPedido, { foreignKey: 'id_pedido' });
db.ItemPedido.belongsTo(db.Pedido, { foreignKey: 'id_pedido' });

// Produto <-> ItemPedido (1:N)
db.Produto.hasMany(db.ItemPedido, { foreignKey: 'id_produto' });
db.ItemPedido.belongsTo(db.Produto, { foreignKey: 'id_produto' });

// Pedido <-> Endereco (1:1 - Opcional)
// O pedido usa um endereço específico
db.Pedido.belongsTo(db.Endereco, { foreignKey: 'id_endereco' });

// Pedido <-> Pagamento (1:N - Schema permite múltiplos pagamentos por pedido)
db.Pedido.hasMany(db.Pagamento, { foreignKey: 'id_pedido' });
db.Pagamento.belongsTo(db.Pedido, { foreignKey: 'id_pedido' });

// Produto <-> Fornecedor (N:N)
db.Produto.belongsToMany(db.Fornecedor, {
  through: db.ProdutoFornecedor,
  foreignKey: 'id_produto',
  otherKey: 'id_fornecedor'
});
db.Fornecedor.belongsToMany(db.Produto, {
  through: db.ProdutoFornecedor,
  foreignKey: 'id_fornecedor',
  otherKey: 'id_produto'
});


module.exports = db;