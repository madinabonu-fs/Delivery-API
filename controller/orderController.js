const Order = require('../models/Order')
const Courier = require('../models/Courier')
const mongoose = require('mongoose')
const {orderSchema} = require('../validators/orderValidator')


exports.createOrder = async (req,res) => {
  try {
    const validation = orderSchema.safeParse(req.body)

    if (!validation.success){
      return res.status(400).json({error: validation.error})
    }

    const {courier} = validation.data

    
    if (!mongoose.Types.ObjectId.isValid(courier)){
      return res.status(400).json({error: "Invalid Courier ID format!"})
    }

   
    const existingCourier = await Courier.findById(courier)

    if (!existingCourier){
      return res.status(404).json({error: "Courier not found!"})
    }

    const newOrder = await Order.create(validation.data)
    res.status(201).json(newOrder)

  } catch (error) {
    res.status(500).json({error: "Internal server error!"})
  }
};


exports.getAllOrders = async (req,res) => {
  try {
    const orders = await Order.find().populate('courier', 'fullname phone')
    res.status(200).json(orders)

  } catch (error) {
    res.status(500).json({error: "Internal server error!"})
  }
}



exports.getOrderStats = async (req,res) => {
  try {
    const stats = await Order.aggregate([
      {
        $group:{
          _id: "$status",
          count: {$sum: 1}
        }
      }
    ])

    res.status(200).json(stats)
  } catch (error) {
    res.status(500).json({error: "Internal server error!"})
  }
}



exports.getOrderById = async (req,res) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)){
      return res.status(400).json({error: "Invalid Order ID format!"})
    }

    const order = await Order.findById(req.params.id).populate('courier', 'fullname phone')
    if (!order){
      return res.status(404).json({error: "Order not found!"})
    }

    res.status(200).json(order)
  } catch (error) {
    res.status(500).json({error: "Internal server error!"})
  }
}



exports.updateOrder = async (req,res) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)){
      return res.status(400).json({error: "Invalid Order ID format!"})
    }


    const validation = orderSchema.partial().safeParse(req.body)

    if (!validation.success){
      return res.status(400).json({error: validation.error})
    }

    const {courier} = validation.data

    
    if (courier){
      if (!mongoose.Types.ObjectId.isValid(courier)){
        return res.status(400).json({error: "Invalid Courier ID format!"})
      }

      const existingCourier = await Courier.findById(courier)

      if (!existingCourier) {
        return res.status(404).json({error: "Courier not found!"})
      }
    }

    const updatedOrder = await Order.findByIdAndUpdate(
      req.params.id,
      validation.data,
      {new: true}
    )

    if (!updatedOrder){
      return res.status(404).json({error: "Order not found!"})
    }

    res.status(200).json(updatedOrder)


  } catch (error) {
    res.status(500).json({error: "Internal server error!"})
  }
}



exports.deleteOrder = async (req,res) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)){
      return res.status(400).json({error: "Invalid Order ID format!"})
    }

    const order = await Order.findByIdAndDelete(req.params.id)

    if(!order){
      return res.status(404).json({error: "Order not found!"})
    }

    res.status(200).json({message: "Order deleted successfully!"})

  } catch (error) {
    res.status(500).json({error: "Internal server error!"})
  }
}
