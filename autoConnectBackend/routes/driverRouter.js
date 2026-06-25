const express = require('express');

const driverRouter = express.Router();

const driverController = require('../controllers/driverConroller');

driverRouter.get('/dashboard/:id', driverController.getDriverDashboard);

module.exports = driverRouter;
