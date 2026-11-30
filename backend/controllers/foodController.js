
const Food = require('../models/Food')
const uploadToCloudinary = require('../utils/uploadToCloudinary')
exports.addFood = async (req, res) => {
  try {
    const { name, description, price, category } = req.body

    if (!name || !price || !category) {
      return res.status(400).json({ message: 'Name, price and category are required' })
    }
    if (!req.file) {
      return res.status(400).json({ message: 'Image is required' })
    }

    const result = await uploadToCloudinary(req.file.buffer)

    const food = await Food.create({
      name,
      description,
      price,
      category,
      image: result.secure_url,
    })
    res.status(201).json(food)
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
}

exports.updateFood = async (req, res) => {
  try {
    const update = { ...req.body }

    if (req.file) {
      const result = await uploadToCloudinary(req.file.buffer)
      update.image = result.secure_url
    }

    const food = await Food.findByIdAndUpdate(req.params.id, update, { new: true })
    if (!food) return res.status(404).json({ message: 'Food not found' })
    res.json(food)
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
}


exports.getFoods = async (req, res) => {
  try {
    const { category } = req.query
    const filter = category ? { category } : {}
    const foods = await Food.find(filter).sort({ createdAt: -1 })
    res.json(foods)
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
}

exports.getFoodById = async (req, res) => {
  try {
    const food = await Food.findById(req.params.id)
    if (!food) return res.status(404).json({ message: 'Food not found' })
    res.json(food)
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
}



exports.deleteFood = async (req, res) => {
  try {
    const food = await Food.findByIdAndDelete(req.params.id)
    if (!food) return res.status(404).json({ message: 'Food not found' })
    res.json({ message: 'Food deleted' })
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
}
