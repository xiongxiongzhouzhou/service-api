module.exports = {
  up: async (queryInterface) => {
    await queryInterface.sequelize.query(`
      delete from categories where model ='SAL3AG1ATGW';`);
    await queryInterface.bulkInsert('categories', [{
      model: 'SAL3AG1ATGW',
      category_id: '1',
      created_at: new Date(),
      updated_at: new Date(),
    }]);
    await queryInterface.sequelize.query(`
      delete from categories where model ='SAL3AG1ATZC';`);
    await queryInterface.bulkInsert('categories', [{
      model: 'SAL3AG1ATZC',
      category_id: '1',
      created_at: new Date(),
      updated_at: new Date(),
    }]);
    await queryInterface.sequelize.query(`
      delete from categories where model ='ALTHRSQ800WRF';`);
    await queryInterface.bulkInsert('categories', [{
      model: 'ALTHRSQ800WRF',
      category_id: '38',
      name: 'RF Thermostats',
      created_at: new Date(),
      updated_at: new Date(),
    }]);
    await queryInterface.sequelize.query(`
      delete from categories where model ='ALTHRCU800';`);
    await queryInterface.bulkInsert('categories', [{
      model: 'ALTHRCU800',
      category_id: '37',
      name: 'Control Box',
      created_at: new Date(),
      updated_at: new Date(),
    }]);
  },

  down: async () => {
  },
};
