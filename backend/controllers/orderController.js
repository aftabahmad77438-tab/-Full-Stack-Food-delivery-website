const Order = require('../models/Order')
const Cart = require('../models/Cart')

// POST /api/orders  body: { address }
exports.placeOrder = async (req, res) => {
  try {
    const { address } = req.body
    if (!address) {
      return res.status(400).json({ message: 'Address is required' })
    }

    const cart = await Cart.findOne({ user: req.user.id }).populate('items.food')
    if (!cart || cart.items.length === 0) {
      return res.status(400).json({ message: 'Cart is empty' })
    }

    const validItems = cart.items.filter((i) => i.food) // drop deleted foods

if (validItems.length === 0) {
  cart.items = []
  await cart.save()
  return res.status(400).json({ message: 'Your cart items are no longer available' })
}

const items = validItems.map((i) => ({
  food: i.food._id,
  name: i.food.name,
  price: i.food.price,
  quantity: i.quantity,
}))

    const totalAmount = items.reduce((sum, i) => sum + i.price * i.quantity, 0)

    const order = await Order.create({
      user: req.user.id,
      items,
      totalAmount,
      address,
    })

    cart.items = []
    await cart.save()

    res.status(201).json(order)
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
}

// GET /api/orders/my
exports.getMyOrders = async (req, res) => {
  try {
    const orders = await Order.find({ user: req.user.id }).sort({ createdAt: -1 })
    res.json(orders)
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
}

// GET /api/orders  (admin)
exports.getAllOrders = async (req, res) => {
  try {
    const orders = await Order.find()
      .populate('user', 'name email')
      .sort({ createdAt: -1 })
    res.json(orders)
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
}

// PUT /api/orders/:id/status  body: { status }  (admin)
exports.updateStatus = async (req, res) => {
  try {
    const { status } = req.body
    const valid = ['Pending', 'Preparing', 'Out for delivery', 'Delivered', 'Cancelled']
    if (!valid.includes(status)) {
      return res.status(400).json({ message: 'Invalid status' })
    }

    const order = await Order.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true }
    )
    if (!order) return res.status(404).json({ message: 'Order not found' })

    res.json(order)
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
}