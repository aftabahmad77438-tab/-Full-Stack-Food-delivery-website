import React, { useContext, useState } from 'react'
import './Login.css'
import { useNavigate } from 'react-router-dom'
import { StoreContext } from '../../Context/Storecontext' // adjust path

const API = `${import.meta.env.VITE_API_URL}/api`
const Login = () => {
  const [state, setState] = useState('Sign Up') // 'Sign Up' | 'Login'
  const [formData, setFormData] = useState({ name: '', email: '', password: '' })
  const [agree, setAgree] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const { setToken, loadCart } = useContext(StoreContext)

  const navigate = useNavigate()

  const changeHandler = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value })

  const submit = async () => {
    setError('')

    if (!formData.email || !formData.password || (state === 'Sign Up' && !formData.name)) {
      return setError('Please fill all fields')
    }
    if (state === 'Sign Up' && !agree) {
      return setError('Please accept the terms')
    }
    const endpoint = state === 'Login' ? '/api/auth/login' : '/api/auth/register'

    const body =
      state === 'Login'
        ? { email: formData.email, password: formData.password }
        : formData

    try {
      setLoading(true)
      const res = await fetch(`${API}${endpoint}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
      })
      const data = await res.json()

      if (res.ok) {
        if (data.token) localStorage.setItem('auth-token', data.token)
        navigate('/')
        setToken(data.token)

        alert(`Welcome ${data.user.name}! You are logged in as ${data.user.role}.`)
      } else {
        setError(data.message || data.error || 'Something went wrong')
      }
    } catch (err) {
      setError('Server not reachable')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className='signup'>
      <div className='page'>
        <h1>{state}</h1>

        <div className='inputs'>
          {state === 'Sign Up' && (
            <input
              type='text'
              name='name'
              value={formData.name}
              onChange={changeHandler}
              placeholder='Your name'
              required
            />
          )}
          <input
            type='email'
            name='email'
            value={formData.email}
            onChange={changeHandler}
            placeholder='Your email'
            required
          />
          <input
            type='password'
            name='password'
            value={formData.password}
            onChange={changeHandler}
            placeholder='Password'
            required
          />
          <button onClick={submit} disabled={loading}>
            {loading ? 'Please wait...' : 'Continue'}
          </button>
        </div>

        {error && <p style={{ color: 'red' }}>{error}</p>}

        {state === 'Sign Up' && (
          <div className='checkbox'>
            <input
              type='checkbox'
              checked={agree}
              onChange={(e) => setAgree(e.target.checked)}
            />
            <p>By continuing, I agree to the terms of use and policy.</p>
          </div>
        )}

        <div className='data'>
          {state === 'Sign Up' ? (
            <p className='one'>
              Already have an account?{' '}
              <span onClick={() => setState('Login')}>Login here</span>
            </p>
          ) : (
            <p className='one'>
              Create an account?{' '}
              <span onClick={() => setState('Sign Up')}>Click here</span>
            </p>
          )}
        </div>
      </div>
    </div>
  )
}

export default Login
