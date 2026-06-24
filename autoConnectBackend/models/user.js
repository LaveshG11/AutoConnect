const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  Name : {
    type : String,
    required : [true, 'Name is required']
  },

  Number : {
    type : Number,
    length : 10, 
    required : [true, 'Number is required']
  },

  role : {
    type : String,
    enum : ['Driver', 'Passenger'],
    default : 'Passenger'
  }
});

module.exports = mongoose.model('User', userSchema);