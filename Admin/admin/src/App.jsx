import { useState } from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import Sidebar from './components/Sidebar'
import Login from './pages/Login'
import AddFood from './pages/AddFood'
import FoodList from './pages/FoodList'
import Orders from './pages/Orders'



const App = () => {
  const [token, setToken] = useState(localStorage.getItem('admin-token') || '')

  const logout = () => {
    localStorage.removeItem('admin-token')
    setToken('')
  }

  if (!token) {
    return (
      <Routes>
        <Route path='*' element={<Login setToken={setToken} />} />
      </Routes>
    )
  }

  return (
    <div className='layout'>
      <Sidebar logout={logout} />
      <main className='content'>
        <Routes>
          <Route path='/add' element={<AddFood token={token} />} />
          <Route path='/list' element={<FoodList token={token} />} />
          <Route path='/orders' element={<Orders token={token} />} />
          <Route path='*' element={<Navigate to='/add' />} />
        </Routes>
      </main>
    </div>
  )
}

export default App
