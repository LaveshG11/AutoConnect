const express = require('express');

const profileRouter = express.Router();

const profileController = require('../controllers/profileController');

profileRouter.get('/:id', profileController.getProfile);
profileRouter.put('/:id', profileController.updateProfile);

module.exports = profileRouter;