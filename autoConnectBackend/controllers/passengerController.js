const User = require('../models/user');

exports.getPassengerDashboard = async (req, res, next) => {
  try{
    const {id} = req.params;

    const passenger = await User.findById(id);

    if(!passenger){
      return res.status(404).json({
        success : false,
        message : "Passenger Not Found"
      });
    }

    if(passenger.role !== "Passenger"){
      return res.status(403).json({
        success : false,
        message : "Access Denied"
      });
    }

    res.status(200).json({
      success : true,
      message : "Passenger Dashboard Loaded",
      passenger : {
        id : passenger._id,
        name : passenger.name,
        number : passenger.number,
        email : passenger.email,
        role : passenger.role
      }
    });
  }
  catch(err) {
    res.status(500).json({
      success : false,
      message : err.message
    });
  }
}