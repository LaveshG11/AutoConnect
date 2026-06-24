const User = require('../models/user');

exports.postLogin = async (req, res, next) => {
  try{
    const {name, number} = req.body;

    const user = await User.findOne({number});

    if(!user){
      return res.status(404).json({message : 'User not found'});
    }

    res.status(200).json({
      message : 'Login Successful',
      role : user.role,
      user
    });
  }
  catch(err){
    res.status(500).json({message : err.message});
  }
}

exports.postSignup = async (req, res, next) => {
  try{
    const {name, number, role, email} = req.body;

    const existingUser = await User.find({number});

    if(existingUser){
      return res.status(400).json({
        message : "User already exists"
      });
    }

    const user = await User.create({
      name, 
      number,
      role, 
      email
    });

    res.status(201).json({message : "Registration Successful"});
  }
  catch(err){
    res.status(500).json({message : err.message});
  }
}