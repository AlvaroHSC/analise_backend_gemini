module.exports = (sequelize, DataTypes) => {
  const Endereco = sequelize.define('Endereco', {
    id_endereco: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true
    },
    id_usuario: {
      type: DataTypes.INTEGER,
      allowNull: false
    },
    rua: DataTypes.STRING(120),
    numero: DataTypes.STRING(10),
    cidade: DataTypes.STRING(80),
    estado: DataTypes.STRING(50),
    cep: DataTypes.STRING(15)
  }, {
    tableName: 'enderecos',
    timestamps: false
  });

  return Endereco;
};