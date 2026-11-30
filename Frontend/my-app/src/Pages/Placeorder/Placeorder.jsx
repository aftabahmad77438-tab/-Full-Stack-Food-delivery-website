import React, { useContext, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import './Placeorder.css'
import { StoreContext } from '../../Context/Storecontext'

const Placeorder = () => {
  const { gettotalamount, API, authHeaders, token, setcartitems } = useContext(StoreContext)
  const navigate = useNavigate()

  const [data, setData] = useState({
    firstName: '',
    lastName: '',
    city: '',
    sector: '',
    street: '',
    house: '',
    phone: '',
    email: '',
  })
  const [loading, setLoading] = useState(false)

  const onChange = (e) => setData({ ...data, [e.target.name]: e.target.value })

  const placeOrder = async () => {
    if (!token) {
      alert('YOU NEED TO LOGIN FIRST!')
      return navigate('/login')
    }
    if (gettotalamount() === 0) {
      return alert('Your cart is empty')
    }
    if (Object.values(data).some((v) => !v.trim())) {
      return alert('Please fill all fields')
    }

    const address =
      `${data.firstName} ${data.lastName}, ` +
      `House ${data.house}, Street ${data.street}, ` +
      `Sector ${data.sector}, ${data.city}. ` +
      `Phone: ${data.phone}, Email: ${data.email}`

    try {
      setLoading(true)
      const res = await fetch(`${API}/orders`, {
        method: 'POST',
        headers: authHeaders,
        body: JSON.stringify({ address }),
      })
      const result = await res.json()

      if (res.ok) {
        setcartitems({})
        alert('Order placed successfully!')
        navigate('/myorders')
      } else {
        alert(result.message || 'Failed to place order')
      }
    } catch (err) {
      alert('Server not reachable')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className='placeorder'>
      <form onSubmit={(e) => e.preventDefault()}>
        <div className="a">
          <input name='firstName' value={data.firstName} onChange={onChange} type='text' placeholder='Enter first name' />
          <input name='lastName' value={data.lastName} onChange={onChange} type='text' placeholder='Enter last name' />
        </div>
        <div className="a">
          <input name='city' value={data.city} onChange={onChange} type='text' placeholder='city' />
          <input name='sector' value={data.sector} onChange={onChange} type='text' placeholder='sector name' />
        </div>
        <div className="a">
          <input name='street' value={data.street} onChange={onChange} type='text' placeholder='street number' />
          <input name='house' value={data.house} onChange={onChange} type='text' placeholder='house number' />
        </div>
        <div className="a">
          <input name='phone' value={data.phone} onChange={onChange} type='text' placeholder='mobile number' />
          <input name='email' value={data.email} onChange={onChange} type='email' placeholder='e-mail' />
        </div>
      </form>

      <div className="payment">
        <h2>cart total</h2>

        <div className="subtotal">
          <p>subtotal</p>
          <p>${gettotalamount()}</p>
        </div>

        <div className="delivery">
          <p>Delivery charges</p>
          <p>${gettotalamount() === 0 ? 0 : 3}</p>
        </div>

        <div className="totalall">
          <p>total amount</p>
          <p>${gettotalamount() === 0 ? 0 : gettotalamount() + 3}</p>
        </div>

        <button className='tbtn' onClick={placeOrder} disabled={loading}>
          {loading ? 'placing order...' : 'place order'}
        </button>
      </div>
    </div>
  )
}

export default Placeorder