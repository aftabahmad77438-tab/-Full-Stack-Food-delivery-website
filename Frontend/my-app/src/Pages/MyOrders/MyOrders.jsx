import React, { useContext, useEffect, useState } from 'react'
import './MyOrders.css'
import { StoreContext } from '../../Context/Storecontext'

const MyOrders = () => {
  const { API, token } = useContext(StoreContext)
  const [orders, setOrders] = useState([])
  const [loading, setLoading] = useState(true)

  const fetchOrders = async () => {
    try {
      const res = await fetch(`${API}/orders/my`, {
        headers: { Authorization: `Bearer ${token}` },
      })
      const data = await res.json()
      if (res.ok) setOrders(data)
    } catch (err) {
      console.log(err)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    if (token) fetchOrders()
    else setLoading(false)
  }, [token])

  if (loading) return <p className='myorders-msg'>Loading...</p>
  if (!token) return <p className='myorders-msg'>Please login to see your orders.</p>
  if (orders.length === 0) return <p className='myorders-msg'>No orders yet.</p>

  return (
    <div className='myorders'>
      <h2>My Orders</h2>

      {orders.map((o) => (
        <div className='myorder-card' key={o._id}>
          <div className='myorder-head'>
            <p>{new Date(o.createdAt).toLocaleString()}</p>
            <span className={`ostatus ${o.status.replace(/\s/g, '-').toLowerCase()}`}>
              {o.status}
            </span>
          </div>

          <ul>
            {o.items.map((i, idx) => (
              <li key={idx}>
                {i.name} x {i.quantity} <span>${i.price * i.quantity}</span>
              </li>
            ))}
          </ul>

          <div className='myorder-foot'>
            <p>📍 {o.address}</p>
            <strong>Total: ${o.totalAmount}</strong>
          </div>

          <button onClick={fetchOrders}>Refresh status</button>
        </div>
      ))}
    </div>
  )
}

export default MyOrders