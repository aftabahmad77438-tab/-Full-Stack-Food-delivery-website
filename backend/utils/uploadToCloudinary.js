const cloudinary = require('../config/cloudinary')
const uploadToCloudinary = (buffer) =>
  new Promise((resolve, reject) => {
    const stream = cloudinary.uploader.upload_stream(
      { folder: 'food-delivery' },
      (error, result) => (error ? reject(error) : resolve(result))
    )
    stream.end(buffer)
  })

module.exports = uploadToCloudinary