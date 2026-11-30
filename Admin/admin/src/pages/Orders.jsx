import { useEffect, useState } from 'react'
const API = `${import.meta.env.VITE_API_URL}/api`
const STATUSES = ['Pending', 'Preparing', 'Out for delivery', 'Delivered', 'Cancelled']

const Orders = ({ token }) => {
  const [orders, setOrders] = useState([])
  const [msg, setMsg] = useState('')

  const headers = {
    'Content-Type': 'application/json',
    Authorization: `Bearer ${token}`,
  }

  const fetchOrders = async () => {
    try {
      const res = await fetch(`${API}/orders`, { headers })
      const data = await res.json()
      if (res.ok) setOrders(data)
      else setMsg(data.message || 'Failed to load orders')
    } catch {
      setMsg('Server not reachable')
    }
  }

  useEffect(() => {
    fetchOrders()
  }, [])

  const updateStatus = async (id, status) => {
    const res = await fetch(`${API}/orders/${id}/status`, {
      method: 'PUT',
      headers,
      body: JSON.stringify({ status }),
    })
    if (res.ok) {
      setOrders((prev) => prev.map((o) => (o._id === id ? { ...o, status } : o)))
    } else {
      setMsg('Failed to update status')
    }
  }

  return (
    <div>
      <h2 className='page-title'>Orders</h2>
      {msg && <p className='error'>{msg}</p>}
      {orders.length === 0 && !msg && <p>No orders yet.</p>}

      <div className='orders'>
        {orders.map((o) => (
          <div className='order-card' key={o._id}>
            <div className='order-head'>
              <div>
                <strong>{o.user?.name || 'Unknown user'}</strong>
                <p className='muted'>{o.user?.email}</p>
              </div>
              <p className='muted'>{new Date(o.createdAt).toLocaleString()}</p>
            </div>

            <ul className='order-items'>
              {o.items.map((i, idx) => (
                <li key={idx}>
                  {i.name} x {i.quantity} <span>${i.price * i.quantity}</span>
                </li>
              ))}
            </ul>

            <p className='muted'>📍 {o.address}</p>

            <div className='order-foot'>
              <strong>Total: ${o.totalAmount}</strong>
              <select
                value={o.status}
                onChange={(e) => updateStatus(o._id, e.target.value)}
                className={`status ${o.status.replace(/\s/g, '-').toLowerCase()}`}
              >
                {STATUSES.map((s) => (
                  <option key={s}>{s}</option>
                ))}
              </select>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Orders
