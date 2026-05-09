import { NavLink } from 'react-router-dom'

const AdminSidebar = () => {
  const linkClass = ({ isActive }) => `px-4 py-2 rounded-lg transition ${isActive ? 'bg-blue-600 text-white' : 'hover:bg-gray-700'}`

  return (
    <div className='w-64 bg-gray-700 text-white p-6 flex flex-col gap-2 min-h-screen'>
      <h2 className='text-xl font-bold mb-6'>Admin Panel</h2>

      <NavLink to='/admin' end className={linkClass}>
        Dashboard
      </NavLink>

      <NavLink to='/admin/categories' className={linkClass}>
        Categories
      </NavLink>

      <NavLink to='/admin/list-products' className={linkClass}>
        Products
      </NavLink>

      <NavLink to='/admin/add-product' className={linkClass}>
        Add Product
      </NavLink>

      <NavLink to='/admin/team-list' className={linkClass}>
        Team
      </NavLink>

      <NavLink to='/admin/add-trainer' className={linkClass}>
        Add Trainer
      </NavLink>

      <NavLink to='/admin/abonement-list' className={linkClass}>
        Memberships
      </NavLink>

      <NavLink to='/admin/add-abonement' className={linkClass}>
        Add Membership
      </NavLink>
    </div>
  )
}

export default AdminSidebar
