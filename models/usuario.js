module.exports = (sequelize, DataTypes) => {
    const Usuario = sequelize.define('Usuario', {
      id_usuario: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true
      },
      nome: {
        type: DataTypes.STRING(100),
        allowNull: false
      },
      email: {
        type: DataTypes.STRING(120),
        allowNull: false,
        unique: true
      },
      senha: {
        type: DataTypes.STRING(255),
        allowNull: false
      }
    }, {
      tableName: 'usuarios',
      timestamps: true,
      createdAt: 'data_cadastro',
      updatedAt: false // Schema não tem 'updatedAt'
    });
  
    return Usuario;
  };