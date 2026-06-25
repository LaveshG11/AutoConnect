const express = require('express');

const driverRouter = express.Router();

const driverController = require('../controllers/driverController');

driverRouter.get('/dashboard/:id', driverController.getDriverDashboard);

module.exports = driverRouter;
