const path = require('path');

const express = require('express');

const authRouter = express.Router();

const rootDir = require('../utils/pathUtil');

const authController = require('../controllers/authController');

authRouter.use(express.static(path.join(rootDir, 'public')));

authRouter.post('/', authController.postLogin);
authRouter.post('/signup', authController.postSignup);