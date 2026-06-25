const User = require('../models/user');

exports.getDriverDashboard = async (req, res, next) => {
  try{
    const {id} = req.params;

    const driver = await User.findById(id);

    if(!driver){
      return res.status(404).json({
        success : false,
        message : "Driver Not Found"
      });
    }

    if(driver.role !== 'Driver'){
      return res.status(403).json({
        success : false,
        message : "Access Denied"
      });
    }

    res.status(200).json({
      success : true,
      message : "Driver Dashboard Loaded",
      driver : {
        id : driver._id,
        name : driver.name,
        email : driver.email,
        role : driver.role,
        number : driver.number
      }
    })

  } catch(err) {
    res.status(500).json({
      success : false,
      message : err.message 
    });
  }
}