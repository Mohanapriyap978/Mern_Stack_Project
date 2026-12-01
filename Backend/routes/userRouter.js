const express = require('express');
const userRouter = express.Router();
const {userLogin,userSignup} = require('../controllers/userController');
userRouter.post('/login',userLogin);
userRouter.post('/signup',userSignup);

module.exports = userRouter;