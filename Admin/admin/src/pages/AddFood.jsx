import { useState } from 'react'

const API = `${import.meta.env.VITE_API_URL}/api`
const AddFood = ({ token }) => {
  const [image, setImage] = useState(null)
  const [data, setData] = useState({ name: '', description: '', price: '', category: 'Burger' })
  const [msg, setMsg] = useState('')

  const onChange = (e) => setData({ ...data, [e.target.name]: e.target.value })

  const submit = async (e) => {
    e.preventDefault()
    setMsg('')

    if (!image) return setMsg('Please select an image')

    const formData = new FormData()
    formData.append('name', data.name)
    formData.append('description', data.description)
    formData.append('price', data.price)
    formData.append('category', data.category)
    formData.append('image', image)

    try {
      const res = await fetch(`${API}/food`, {
        method: 'POST',
        headers: { Authorization: `Bearer ${token}` }, // no Content-Type here
        body: formData,
      })
      const result = await res.json()

      if (res.ok) {
        setMsg('Food added successfully')
        setData({ name: '', description: '', price: '', category: 'Burger' })
        setImage(null)
      } else {
        setMsg(result.message || 'Failed to add food')
      }
    } catch {
      setMsg('Server not reachable')
    }
  }

  return (
    <form className='add-form' onSubmit={submit}>
      <h2>Add Food</h2>

      <label className='img-label'>
        {image ? (
          <img src={URL.createObjectURL(image)} alt='preview' />
        ) : (
          <span>Click to upload image</span>
        )}
        <input type='file' accept='image/*' hidden onChange={(e) => setImage(e.target.files[0])} />
      </label>

      <input name='name' value={data.name} onChange={onChange} placeholder='Food name' required />
      <textarea name='description' value={data.description} onChange={onChange} placeholder='Description' rows='3' />

      <div className='row'>
        <select name='category' value={data.category} onChange={onChange}>
          <option>Salad</option>
          <option>Pure veg</option>
          <option>Pasta</option>
          <option>Deserts</option>
          <option>Rolls</option> 
          <option>Sandwich</option> 
          <option>Cake</option> 
          <option>Noodles</option> 
        </select>
        <input name='price' type='number' value={data.price} onChange={onChange} placeholder='Price' required />
      </div>

      {msg && <p className='msg'>{msg}</p>}
      <button type='submit'>Add Food</button>
    </form>
  )
}

export default AddFood
