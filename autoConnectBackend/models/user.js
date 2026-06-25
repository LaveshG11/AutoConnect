const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  name : {
    type : String,
    required : [true, 'Name is required']
  },

  number : {
    type : Number,
    length : 10, 
    required : [true, 'Number is required'],
    unique : true
  },

  role : {
    type : String,
    enum : ['Driver', 'Passenger'],
    default : 'Passenger'
  },

  email : {
    type : String,
    required : [true, 'Email is required'],
    unique : true
  }
});

module.exports = mongoose.model('User', userSchema);