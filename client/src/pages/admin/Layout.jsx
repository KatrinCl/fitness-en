import AdminNavbar from '../../components/admin/AdminNavbar'
import AdminSidebar from '../../components/admin/AdminSidebar'
import { Outlet } from 'react-router-dom'

const Layout = () => {
  return (
    <div>
      <AdminNavbar />
      <div className='flex min-h-screen'>
        <AdminSidebar />
        <div className='flex-1 p-6 bg-gray-50'>
          <Outlet />
        </div>
      </div>
    </div>
  )
}

export default Layout
