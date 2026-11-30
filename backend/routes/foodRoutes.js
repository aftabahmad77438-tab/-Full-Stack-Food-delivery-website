const upload = require('../middleware/upload')
const express = require('express')
const {
  addFood,
  getFoods,
  getFoodById,
  updateFood,
  deleteFood,
} = require('../controllers/foodController')
const { protect, adminOnly } = require('../middleware/auth')

const router = express.Router()

router.get('/', getFoods)
router.get('/:id', getFoodById)
router.post('/', protect, adminOnly, upload.single('image'), addFood)
router.put('/:id', protect, adminOnly, upload.single('image'), updateFood)
router.delete('/:id', protect, adminOnly, deleteFood)

module.exports = router