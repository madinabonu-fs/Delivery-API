const express = require('express')
const courierRouter = express.Router()
const courierController = require('../controller/courierController')
const {authMiddleware} = require('../middlewares/authMiddleware')
const {roleMiddleware} = require('../middlewares/roleMiddleware')

// courierRouter.use(authMiddleware)

courierRouter.get('/', courierController.getAllCouriers)
courierRouter.get('/:id', courierController.getCourierById)

courierRouter.post('/', courierController.createCourier)
courierRouter.put('/:id', courierController.updateCourier)
courierRouter.delete('/:id', courierController.deleteCourier)

module.exports = courierRouter
