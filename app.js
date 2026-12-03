require('dotenv').config()
const connectDB = require("./config/db")
const express = require("express")
const authRouter = require('./routes/authRoutes')
const courierRouter = require('./routes/courierRoutes')
const orderRouter = require('./routes/orderRoutes')
const cors = require("cors")

const app = express()

app.use(express.json())
app.use(
    cors({
        origin: ["https://delivery-react.onrender.com"]
    })
)
connectDB()

app.use(authRouter)
app.use('/couriers', courierRouter)
app.use('/orders', orderRouter)

const PORT = process.env.PORT
app.listen(PORT, () => {
    console.log(`Server on port ${PORT} is working!`)
})
