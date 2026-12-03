const express = require('express')
const orderRouter = express.Router()
const orderController = require('../controller/orderController')
const {authMiddleware} = require('../middlewares/authMiddleware')
const {roleMiddleware} = require('../middlewares/roleMiddleware')
const {orderSchema} = require('../validators/orderValidator')

// orderRouter.use(authMiddleware)

orderRouter.get('/', orderController.getAllOrders)
orderRouter.get('/stats', roleMiddleware('admin','manager'), orderController.getOrderStats)
orderRouter.get('/:id', orderController.getOrderById)

orderRouter.post('/', orderController.createOrder)
orderRouter.put('/:id', orderController.updateOrder)
orderRouter.delete('/:id', orderController.deleteOrder)

module.exports = orderRouter
