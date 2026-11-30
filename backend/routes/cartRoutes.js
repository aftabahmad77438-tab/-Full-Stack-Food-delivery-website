const express = require('express')
const {
  getCart,
  addToCart,
  updateQuantity,
  removeFromCart,
  clearCart,
} = require('../controllers/cartController')
const { protect } = require('../middleware/auth')

const router = express.Router()

router.use(protect) // every cart route needs login

router.get('/', getCart)
router.post('/', addToCart)
router.delete('/', clearCart)
router.put('/:foodId', updateQuantity)
router.delete('/:foodId', removeFromCart)

module.exports = router