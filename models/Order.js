const mongoose = require("mongoose")

const orderSchema = new mongoose.Schema({
    customerName:{
        type: String,
        required: true
    },
    address:{
        type: String,
        required: true
    },
    price:{
        type: Number,
        required: true
    },
    status:{
        type: String,
        required: true,
        enum: ['pending','on_the_way','delivered','cancelled'],
        default: "pending"
    },
    isPaid:{
        type: Boolean,
        default: false
    },
    courier:{
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Courier',
        required: true
    }
})


module.exports = mongoose.model('Order',orderSchema)