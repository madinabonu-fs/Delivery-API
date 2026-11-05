const Courier = require('../models/Courier')
const mongoose = require('mongoose')
const {courierSchema} = require('../validators/courierValidator')

exports.createCourier = async (req,res) => {
  try {
    const validation = courierSchema.safeParse(req.body)
    if(!validation.success){
      return res.status(400).json({error: validation.error})
    }

    const newCourier = await Courier.create(validation.data)
    res.status(201).json(newCourier)

  } catch (error) {
    console.log(error)
    res.status(500).json({error: "Internal server error!"})
  }
}

exports.getAllCouriers = async (req,res) => {
  try {
    const couriers = await Courier.find()

    res.status(200).json(couriers)
  } catch (error) {
    res.status(500).json({error: "Internal server error!"})
  }
}

exports.getCourierById = async (req,res) => {
  try {
    if(!mongoose.Types.ObjectId.isValid(req.params.id)){
      return res.status(400).json({error: "Invalid Courier ID format!"})
    }

    const courier = await Courier.findById(req.params.id)

    if (!courier) return res.status(404).json({error: "Courier not found!"})
    res.status(200).json(courier)

  } catch (error) {
    res.status(500).json({ error: "Internal server error!" })
  }
}

exports.updateCourier = async (req,res) => {
  try {
    if(!mongoose.Types.ObjectId.isValid(req.params.id)){
      return res.status(400).json({error: "Invalid Courier ID format!"})
    }

    const validation = courierSchema.safeParse(req.body)
    if(!validation.success){
      return res.status(400).json({error: validation.error})
    }

    const courier = await Courier.findByIdAndUpdate(
        req.params.id,
        validation.data, 
        { new: true }
    )

    if(!courier){
        return res.status(404).json({error: "Courier not found!"})
    }

    res.status(200).json(courier)
  } catch (error) {
    res.status(500).json({error: "Internal server error!"})
  }
}

exports.deleteCourier = async (req,res) => {
  try {
    if(!mongoose.Types.ObjectId.isValid(req.params.id)){
      return res.status(400).json({error: "Invalid Courier ID format!"})
    }

    const courier = await Courier.findByIdAndDelete(req.params.id)

    if (!courier){
        return res.status(404).json({error: "Courier not found!"})
    }

    res.status(200).json({message: "Courier deleted successfully!"})
  } catch (error) {
    res.status(500).json({error: "Internal server error!"})
  }
}
