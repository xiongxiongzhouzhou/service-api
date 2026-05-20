module.exports = {
  up: async (queryInterface, Sequelize) => {
    await queryInterface.addColumn('one_touch_communication_configs', 'notification_emails', {
      type: Sequelize.JSONB,
      defaultValue: [],
      allowNull: true,
    });
  },

  down: async (queryInterface, Sequelize) => {
    queryInterface.removeColumn('one_touch_communication_configs', 'notification_emails');
  },
}
