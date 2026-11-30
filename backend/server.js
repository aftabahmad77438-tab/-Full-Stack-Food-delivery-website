require('dotenv').config()
const express = require('express')
const cors = require('cors')
const connectDB = require('./config/db')

const app = express()
connectDB()


app.use(cors())
app.use(express.json())
app.use('/images', express.static('uploads'))
app.get('/', (req, res) => res.send('API running'))


app.use('/api/auth', require('./routes/authRoutes'))
app.use('/api/food', require('./routes/foodRoutes'))
app.use('/api/cart', require('./routes/cartRoutes'))
app.use('/api/orders', require('./routes/orderRoutes'))



app.listen(process.env.PORT, () =>
  console.log(`Server running on port ${process.env.PORT}`)
)