'use strict';

module.exports = (sequelize, DataTypes) => {
  
  const User = sequelize.define("User", {
    username: DataTypes.STRING,
    email: DataTypes.STRING
  });

  User.associate = function(models) {
    // A User has many Posts
    User.hasMany(models.Post, {
      foreignKey: 'userId',
      as: 'posts'
    });
  };
  return User;
};