'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  // async up (queryInterface, Sequelize) {
  //   /**
  //    * Add altering commands here.
  //    *
  //    * Example:
  //    * await queryInterface.createTable('users', { id: Sequelize.INTEGER });
  //    */
  // },
  async up(queryInterface,Sequelize){
    await queryInterface.addIndex("Users",['email'],{
      name:"email_index"
    })
  },

  async up(queryInterface,Sequelize){
    await queryInterface.addColumn("Users",'password',{
      type:Sequelize.STRING
    });
  },
  
  async down(queryInterface, Sequelize) {
    await queryInterface.removeColumn("Users",'password')
  },
  async down(queryInterface,Sequelize){
    await queryInterface.removeIndex("Users",'email_index');
  },

  // async down (queryInterface, Sequelize) {
  //   /**
  //    * Add reverting commands here.
  //    *
  //    * Example:
  //    * await queryInterface.dropTable('users');
  //    */
  // }
};
