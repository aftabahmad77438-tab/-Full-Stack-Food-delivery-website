import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

const API = `${import.meta.env.VITE_API_URL}/api`
const Login = ({ setToken }) => {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const navigate = useNavigate()

  const submit = async (e) => {
    e.preventDefault()
    setError('')
    try {
      const res = await fetch(`${API}/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      })
      const data = await res.json()

      if (!res.ok) return setError(data.message || 'Login failed')
      if (data.user.role !== 'admin') return setError('Admin access only')

      localStorage.setItem('admin-token', data.token)
      setToken(data.token)
      navigate('/add')
    } catch {
      setError('Server not reachable')
    }
  }

  return (
    <div className='login-page'>
      <form className='login-box' onSubmit={submit}>
        <h2>Admin Login</h2>
        <input type='email' placeholder='Email' value={email} onChange={(e) => setEmail(e.target.value)} required />
        <input type='password' placeholder='Password' value={password} onChange={(e) => setPassword(e.target.value)} required />
        {error && <p className='error'>{error}</p>}
        <button type='submit'>Login</button>
      </form>
    </div>
  )
}

export default Login
