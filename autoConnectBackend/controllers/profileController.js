const User = require('../models/user');

exports.getProfile = async (req, res, next) => {
  try {
    // const {id} = req.params;

    const user = await User.findById(req.params.id);

    if(!user){
      return res.status(404).json({
        success : false,
        message : "User Not Exist"
      });
    }

    res.status(200).json({
      success : true,
      user
    });
  }
  catch(err){
    res.status(500).json({
      success : false,
      message : err.message
    })
  }
}

exports.updateProfile = async (req, res, next) => {
  try{
    const {name, email} = req.body;

    const user = await User.findByIdAndUpdate(
      req.params.id,
      {name, email},
      {new : true}
    );

    if(!user){
      return res.status(404).json({
        success : false,
        message : "User Not Exists"
      });
    }

    await user.save();

    res.status(200).json({
      success : true,
      message : "Profile updated successfully",
      user
    });
  }
  catch(err){
    res.status(500).json({
      success : false,
      message : err.message
    });
  }
}

