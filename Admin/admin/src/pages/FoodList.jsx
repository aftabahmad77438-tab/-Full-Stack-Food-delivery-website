import { useEffect, useState } from 'react'

const API = `${import.meta.env.VITE_API_URL}/api`
const FoodList = ({ token }) => {
  const [foods, setFoods] = useState([])
  const [editing, setEditing] = useState(null) // food being edited
  const [image, setImage] = useState(null)
  const [msg, setMsg] = useState('')

  const fetchFoods = async () => {
    const res = await fetch(`${API}/food`)
    setFoods(await res.json())
  }

  useEffect(() => {
    fetchFoods()
  }, [])

  const deleteFood = async (id) => {
    if (!window.confirm('Delete this food?')) return
    const res = await fetch(`${API}/food/${id}`, {
      method: 'DELETE',
      headers: { Authorization: `Bearer ${token}` },
    })
    if (res.ok) fetchFoods()
    else setMsg('Failed to delete')
  }

  const startEdit = (food) => {
    setEditing({ ...food })
    setImage(null)
    setMsg('')
  }

  const onChange = (e) => setEditing({ ...editing, [e.target.name]: e.target.value })

  const saveEdit = async (e) => {
    e.preventDefault()

    const formData = new FormData()
    formData.append('name', editing.name)
    formData.append('description', editing.description || '')
    formData.append('price', editing.price)
    formData.append('category', editing.category)
    if (image) formData.append('image', image)

    const res = await fetch(`${API}/food/${editing._id}`, {
      method: 'PUT',
      headers: { Authorization: `Bearer ${token}` }, // no Content-Type
      body: formData,
    })

    if (res.ok) {
      setEditing(null)
      fetchFoods()
    } else {
      const result = await res.json()
      setMsg(result.message || 'Failed to update')
    }
  }

  return (
    <div>
      <h2 className='page-title'>Food List</h2>
      {msg && <p className='error'>{msg}</p>}

      <table className='food-table'>
        <thead>
          <tr>
            <th>Image</th>
            <th>Name</th>
            <th>Category</th>
            <th>Price</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {foods.map((f) => (
            <tr key={f._id}>
              <td><img src={f.image} alt={f.name} /></td>
              <td>{f.name}</td>
              <td>{f.category}</td>
              <td>${f.price}</td>
              <td>
                <button className='edit-btn' onClick={() => startEdit(f)}>Edit</button>
                <button className='del-btn' onClick={() => deleteFood(f._id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {editing && (
        <div className='modal'>
          <form className='modal-box' onSubmit={saveEdit}>
            <h3>Edit Food</h3>

            <label className='img-label'>
              <img src={image ? URL.createObjectURL(image) : editing.image} alt='preview' />
              <input type='file' accept='image/*' hidden onChange={(e) => setImage(e.target.files[0])} />
            </label>

            <input name='name' value={editing.name} onChange={onChange} required />
            <textarea name='description' value={editing.description || ''} onChange={onChange} rows='3' />
            <div className='row'>
              <select name='category' value={editing.category} onChange={onChange}>
                <option>Salad</option>
                <option>Noodles</option>
                <option>Pasta</option>
                <option>Deserts</option>
                <option>Cake</option>
                <option>Rolls</option>
                <option>Sandwich</option>
                <option>Pure veg</option>
              </select>
              <input name='price' type='number' value={editing.price} onChange={onChange} required />
            </div>

            <div className='row'>
              <button type='submit' className='save-btn'>Save</button>
              <button type='button' className='cancel-btn' onClick={() => setEditing(null)}>Cancel</button>
            </div>
          </form>
        </div>
      )}
    </div>
  )
}

export default FoodList
