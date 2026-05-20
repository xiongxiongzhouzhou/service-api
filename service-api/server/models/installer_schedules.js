module.exports = (sequelize, DataTypes) => {
  const installer_schedules = sequelize.define('installer_schedules', {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },
    occupant_id: {
      type: DataTypes.UUID,
      allowNull: false,
      references: {
        model: 'occupants',
        key: 'id',
      },
      onUpdate: 'CASCADE',
      onDelete: 'SET NULL',
    },
    notes: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
    start_date: {
      type: DataTypes.DATE,
      allowNull: false,
      defaultValue: sequelize.literal('CURRENT_TIMESTAMP'),
    },
    end_date: {
      type: DataTypes.DATE,
      allowNull: false,
      defaultValue: sequelize.literal('CURRENT_TIMESTAMP'),
    },
    title: {
      type: DataTypes.STRING(200),
      allowNull: true,
    },
    customer_name: {
      type: DataTypes.STRING(200),
      allowNull: true,
    },
    customer_phone: {
      type: DataTypes.STRING(200),
      allowNull: true,
    },
    country: {
      type: DataTypes.STRING(200),
      allowNull: true,
    },
    street_line_1: {
      type: DataTypes.STRING(200),
      allowNull: true,
    },
    street_line_2: {
      type: DataTypes.STRING(200),
      allowNull: true,
    },
    pincode: {
      type: DataTypes.STRING(200),
      allowNull: true,
    },
    timezone: {
      type: DataTypes.STRING(200),
      allowNull: true,
    },
    created_at: {
      allowNull: false,
      type: DataTypes.DATE,
    },
    updated_at: {
      allowNull: false,
      type: DataTypes.DATE,
    },
  },
  {
    freezeTableName: true,
    tableName: 'installer_schedules',
  });
  installer_schedules.associate = (models) => {
    installer_schedules.belongsTo(models.occupants, { foreignKey: 'occupant_id' });
  };

  return installer_schedules;
};
