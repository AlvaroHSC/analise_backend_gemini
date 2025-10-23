module.exports = (sequelize, DataTypes) => {
  const Produto = sequelize.define('Produto', {
    id_produto: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true
    },
    id_categoria: DataTypes.INTEGER,
    nome: {
      type: DataTypes.STRING(120),
      allowNull: false
    },
    descricao: DataTypes.TEXT,
    preco: {
      type: DataTypes.DECIMAL(10, 2),
      allowNull: false
    },
    estoque: {
      type: DataTypes.INTEGER,
      defaultValue: 0
    }
  }, {
    tableName: 'produtos',
    timestamps: false
  });

  return Produto;
};