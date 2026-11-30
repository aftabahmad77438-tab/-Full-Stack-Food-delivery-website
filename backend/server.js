require('dotenv').config()
const express = require('express')
const cors = require('cors')
const connectDB = require('./config/db')

const app = express()

app.use(cors({ origin: [process.env.FRONTEND_URL, process.env.ADMIN_URL] }))
app.use(express.json())

app.use(async (req, res, next) => {
  try {
    await connectDB()
    next()
  } catch (err) {
    res.status(500).json({ message: 'Database connection failed' })
  }
})

app.get('/', (req, res) => res.send('API running'))
app.use('/api/auth', require('./routes/authRoutes'))
app.use('/api/food', require('./routes/foodRoutes'))
app.use('/api/cart', require('./routes/cartRoutes'))
app.use('/api/orders', require('./routes/orderRoutes'))

if (process.env.NODE_ENV !== 'production') {
  app.listen(process.env.PORT || 5000, () =>
    console.log(`Server running on port ${process.env.PORT || 5000}`)
  )
}

module.exports = app
