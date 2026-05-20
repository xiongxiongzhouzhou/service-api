module.exports = {
  up: async (queryInterface) => {
    await queryInterface.sequelize.query(`
      delete from categories where model ='SMSZB_120';`);
    await queryInterface.bulkInsert('categories', [{
      model: 'SMSZB_120',
      category_id: '23',
      name: "Smoke Detector",
      created_at: new Date(),
      updated_at: new Date(),
    }]);
    await queryInterface.sequelize.query(`
      delete from categories where model ='HESZB_120';`);
    await queryInterface.bulkInsert('categories', [{
      model: 'HESZB_120',
      category_id: '209',
      name: "Heat Detector",
      created_at: new Date(),
      updated_at: new Date(),
    }]);
  
  },

  down: async () => {
  },
};
