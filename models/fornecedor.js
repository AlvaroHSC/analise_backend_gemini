module.exports = (sequelize, DataTypes) => {
  const Fornecedor = sequelize.define('Fornecedor', {
    id_fornecedor: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true
    },
    nome: {
      type: DataTypes.STRING(100),
      allowNull: false
    },
    contato: DataTypes.STRING(100)
  }, {
    tableName: 'fornecedores',
    timestamps: false
  });

  return Fornecedor;
};