const User = require('../models/User')
const bcrypt = require('bcrypt')
const generateToken = require('../utils/generateToken')
const sendMail = require('../config/mail')
const otpStore = require('../utils/otpStore')
const {registerSchema,loginSchema} = require('../validators/userValidator')


exports.registerUser = async (req,res) => {
  try {
    const validation = registerSchema.safeParse(req.body)


    if(!validation.success){
      return res.status(400).json({error: validation.error})
    }

    const {fullname,email,password} = validation.data

    const existingUser = await User.findOne({email})

    if(existingUser){
      return res.status(409).json({error: "Email already exists!"})
    }

    const hashedPassword = await bcrypt.hash(password, 10)

    const newUser = await User.create({
      fullname,
      email,
      password: hashedPassword,
      role: 'user'
    })

    const userObject = newUser.toObject()
    delete userObject.password

    res.status(201).json({message: "User registered successfully!", user: userObject })

  } catch (error){
    res.status(500).json({error: "Internal server error!"})
  }
}


exports.loginUser = async (req,res) => {
  try {
    const validation = loginSchema.safeParse(req.body)


    if(!validation.success){
      return res.status(400).json({error: validation.error})
    }

    const {email, password} = validation.data

    const user = await User.findOne({email})


    if(!user){
      return res.status(401).json({error: "Invalid email or password!"})
    }

    const isMatch = await bcrypt.compare(password, user.password)

    if(!isMatch){
      return res.status(401).json({error: "Invalid email or password!"})
    }

    const token = generateToken(user)

    res.status(200).json({message: "Login successful!", token})

  } catch (error) {
    res.status(500).json({error: "Internal server error!"})
  }
}


exports.getProfile = async (req,res) => {
  try {
    const user = await User.findById(req.user.id).select('-password -otp -otpExpires')
    if(!user){
      return res.status(404).json({error: "User not found!"})
    }

    res.status(200).json(user)

  } catch (error) {
    res.status(500).json({error: "Internal server error!"})
  }
}

exports.sendOtp = async (req,res) => {
  try {
    const {email} = req.body
    if (!email){
        return res.status(400).json({error: "Email is required!"})
    }


    const user = await User.findOne({email})

    if (!user){ 
        return res.status(404).json({error: "User not found!"})
    }

    const otp = Math.floor(100000 + Math.random() * 900000).toString()

    const otpExpires = new Date(Date.now() + 5 * 60 * 1000)

    user.otp = otp
    user.otpExpires = otpExpires
    await user.save()

    otpStore[email] = {otp, expires: otpExpires}

    await sendMail(email, "Your OTP Code", `Your 6-digit OTP verification code is: ${otp}`)

    res.status(200).json({message: "OTP sent successfully to email!"})

  } catch (error) {
    res.status(500).json({error: "Internal server error!"})
  }
}

exports.verifyOtp = async (req,res) => {
  try {
    const {email,otp } = req.body
    if(!email || !otp){
        return res.status(400).json({error: "Email and OTP are required!"})
    }

    const user = await User.findOne({email})

    if(!user){
        return res.status(404).json({error: "User not found!"})
    }

    if (user.otp !== otp) {
      return res.status(400).json({error: "Invalid OTP code!"})
    }


    if (new Date() > user.otpExpires) {
      return res.status(400).json({error: "OTP code has expired!"})
    }

    user.isVerified = true
    user.otp = undefined
    user.otpExpires = undefined
    await user.save()

    if (otpStore[email]) delete otpStore[email]

    res.status(200).json({message: "Email verified successfully!"})

  } catch (error) {
    res.status(500).json({error: "Internal server error!"})
  }
}
