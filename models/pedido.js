module.exports = (sequelize, DataTypes) => {
  const Pedido = sequelize.define('Pedido', {
    id_pedido: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true
    },
    id_usuario: {
      type: DataTypes.INTEGER,
      allowNull: false
    },
    id_endereco: DataTypes.INTEGER,
    status: {
      type: DataTypes.ENUM('Pendente', 'Pago', 'Enviado', 'Concluído', 'Cancelado'),
      defaultValue: 'Pendente'
    }
  }, {
    tableName: 'pedidos',
    timestamps: true,
    createdAt: 'data_pedido',
    updatedAt: false
  });

  return Pedido;
};