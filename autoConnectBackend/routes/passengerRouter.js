const express = require('express');

const passengerRouter = express.Router();

const passengerController = require('../controllers/passengerController');

passengerRouter.get('/dashboard/:id', passengerController.getPassengerDashboard);

module.exports = passengerRouter;