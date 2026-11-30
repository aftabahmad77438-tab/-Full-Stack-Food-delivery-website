const Cart = require('../models/Cart')
const Food = require('../models/Food')

// GET /api/cart
exports.getCart = async (req, res) => {
  try {
    const cart = await Cart.findOne({ user: req.user.id }).populate('items.food')
    res.json(cart || { items: [] })
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
}

// POST /api/cart  body: { foodId, quantity }
exports.addToCart = async (req, res) => {
  try {
    const { foodId, quantity = 1 } = req.body

    const food = await Food.findById(foodId)
    if (!food) return res.status(404).json({ message: 'Food not found' })

    let cart = await Cart.findOne({ user: req.user.id })
    if (!cart) cart = new Cart({ user: req.user.id, items: [] })

    const item = cart.items.find((i) => i.food.toString() === foodId)
    if (item) {
      item.quantity += quantity
    } else {
      cart.items.push({ food: foodId, quantity })
    }

    await cart.save()
    await cart.populate('items.food')
    res.json(cart)
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
}

// PUT /api/cart/:foodId  body: { quantity }
exports.updateQuantity = async (req, res) => {
  try {
    const { quantity } = req.body
    if (!quantity || quantity < 1) {
      return res.status(400).json({ message: 'Quantity must be at least 1' })
    }

    const cart = await Cart.findOne({ user: req.user.id })
    if (!cart) return res.status(404).json({ message: 'Cart not found' })

    const item = cart.items.find((i) => i.food.toString() === req.params.foodId)
    if (!item) return res.status(404).json({ message: 'Item not in cart' })

    item.quantity = quantity
    await cart.save()
    await cart.populate('items.food')
    res.json(cart)
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
}

// DELETE /api/cart/:foodId
exports.removeFromCart = async (req, res) => {
  try {
    const cart = await Cart.findOne({ user: req.user.id })
    if (!cart) return res.status(404).json({ message: 'Cart not found' })

    cart.items = cart.items.filter((i) => i.food.toString() !== req.params.foodId)
    await cart.save()
    await cart.populate('items.food')
    res.json(cart)
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
}

// DELETE /api/cart  (clear all)
exports.clearCart = async (req, res) => {
  try {
    await Cart.findOneAndUpdate({ user: req.user.id }, { items: [] })
    res.json({ message: 'Cart cleared' })
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
}