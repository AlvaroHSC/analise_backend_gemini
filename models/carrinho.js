module.exports = (sequelize, DataTypes) => {
  const Carrinho = sequelize.define('Carrinho', {
    id_carrinho: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true
    },
    id_usuario: {
      type: DataTypes.INTEGER,
      allowNull: false
    }
  }, {
    tableName: 'carrinhos',
    timestamps: true,
    createdAt: 'data_criacao',
    updatedAt: false
  });

  return Carrinho;
};