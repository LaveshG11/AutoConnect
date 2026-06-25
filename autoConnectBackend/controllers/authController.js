const User = require('../models/user');
const jwt = require('jsonwebtoken');

exports.postLogin = async (req, res, next) => {
  try{
    const {name, email} = req.body;

    const user = await User.findOne({email});

    if(!user){
      return res.status(404).json({
        message : 'User not found'
      });
    }

    const token = jwt.sign(
      {
        userId: user._id,
        role: user.role
      },
      process.env.JWT_SECRET,
      {
        expiresIn: '7d'
      }
    );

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

    const existingUser = await User.findOne({email});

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

    await user.save();

    res.status(201).json({message : "Registration Successful"});
  }
  catch(err){
    res.status(500).json({message : err.message});
  }
}