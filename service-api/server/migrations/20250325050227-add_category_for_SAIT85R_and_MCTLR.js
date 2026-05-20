module.exports = {
  up: async (queryInterface) => {
    await queryInterface.sequelize.query(`
      delete from categories where model ='SAIT85R';`);
    await queryInterface.bulkInsert('categories', [{
      model: 'SAIT85R',
      category_id: '1',
      created_at: new Date(),
      updated_at: new Date(),
    }]);
    await queryInterface.sequelize.query(`
      delete from categories where model ='MCTLR';`);
    await queryInterface.bulkInsert('categories', [{
      model: 'MCTLR',
      category_id: '1',
      created_at: new Date(),
      updated_at: new Date(),
    }]);
  
  },

  down: async () => {
  },
};
