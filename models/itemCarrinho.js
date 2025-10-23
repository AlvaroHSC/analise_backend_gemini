module.exports = (sequelize, DataTypes) => {
  const ItemCarrinho = sequelize.define('ItemCarrinho', {
    id_item: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true
    },
    id_carrinho: {
      type: DataTypes.INTEGER,
      allowNull: false
    },
    id_produto: {
      type: DataTypes.INTEGER,
      allowNull: false
    },
    quantidade: {
      type: DataTypes.INTEGER,
      allowNull: false
    }
  }, {
    tableName: 'itens_carrinho',
    timestamps: false
  });

  return ItemCarrinho;
};