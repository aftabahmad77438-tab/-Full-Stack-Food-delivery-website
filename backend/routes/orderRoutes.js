const express = require('express')
const {
  placeOrder,
  getMyOrders,
  getAllOrders,
  updateStatus,
} = require('../controllers/orderController')
const { protect, adminOnly } = require('../middleware/auth')

const router = express.Router()

router.use(protect)

router.post('/', placeOrder)
router.get('/my', getMyOrders)
router.get('/', adminOnly, getAllOrders)
router.put('/:id/status', adminOnly, updateStatus)

module.exports = router