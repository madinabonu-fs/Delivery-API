const express = require('express')
const authRouter = express.Router()
const authController = require('../controller/authController')
const {authMiddleware} = require('../middlewares/authMiddleware')


authRouter.post('/register', authController.registerUser)
authRouter.post('/login', authController.loginUser)
authRouter.post('/send-otp', authController.sendOtp)
authRouter.post('/verify-otp', authController.verifyOtp)
authRouter.get('/profile', authMiddleware, authController.getProfile)

module.exports = authRouter
