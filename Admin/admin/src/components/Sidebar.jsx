import { NavLink } from 'react-router-dom'

const Sidebar = ({ logout }) => {
  return (
    <aside className='sidebar'>
      <h2>Admin Panel</h2>
      <NavLink to='/add'>Add Food</NavLink>
      <NavLink to='/list'>Food List</NavLink>
      <NavLink to='/orders'>Orders</NavLink>
      <button onClick={logout}>Logout</button>
    </aside>
  )
}

export default Sidebar