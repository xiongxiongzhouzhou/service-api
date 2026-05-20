module.exports = {
  up: async (queryInterface, Sequelize) => {
    await queryInterface.createTable('verification_emails', {
      id: {
        type: Sequelize.UUID,
        defaultValue: Sequelize.UUIDV4,
        primaryKey: true,
      },
      email: {
        type: Sequelize.STRING,
        allowNull: false,
      },
      otp_code: {
        type: Sequelize.STRING(6),
        allowNull: false,
      },
      created_at: {
        allowNull: false,
        type: Sequelize.DATE,
      },
      updated_at: {
        allowNull: false,
        type: Sequelize.DATE,
      },
    });
    await queryInterface.addIndex('verification_emails', ['email']);
  },
  down: async (queryInterface) => {
    await queryInterface.dropTable('verification_emails');
  },
};
