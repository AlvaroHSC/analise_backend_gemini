module.exports = (sequelize, DataTypes) => {
  const Pagamento = sequelize.define('Pagamento', {
    id_pagamento: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true
    },
    id_pedido: {
      type: DataTypes.INTEGER,
      allowNull: false
    },
    valor: {
      type: DataTypes.DECIMAL(10, 2),
      allowNull: false
    },
    metodo: {
      type: DataTypes.ENUM('Cartao', 'Pix', 'Boleto'),
      allowNull: false
    },
    status: {
      type: DataTypes.ENUM('Pendente', 'Aprovado', 'Recusado'),
      defaultValue: 'Pendente'
    }
  }, {
    tableName: 'pagamentos',
    timestamps: true,
    createdAt: 'data_pagamento',
    updatedAt: false
  });

  return Pagamento;
};