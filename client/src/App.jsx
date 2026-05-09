import { Routes, Route, useLocation } from 'react-router-dom'
import Home from './pages/Home'
import Footer from './components/Footer'
import Team from './pages/Team'
import Abonements from './pages/Abonements'
import Market from './pages/Market'
import ProductPage from './pages/ProductPage'
import AbonementPage from './pages/AbonementPage'
import ScrollToTop from './components/ScrollToTop'
import ScrollToHash from './components/ScrollToHash'
import Layout from './pages/admin/Layout'
import CategoryList from './pages/admin/CategoryList'
import AddProduct from './pages/admin/AddProduct'
import ProductList from './pages/admin/ProductList'
import TeamList from './pages/admin/TeamList'
import AddTrainer from './pages/admin/AddTrainer'
import AbonementList from './pages/admin/AbonementList'
import AddAbonement from './pages/admin/AddAbonement'
import Dashboard from './pages/admin/Dashboard'
import { Toaster } from 'react-hot-toast'
import AdminLogin from './pages/admin/AdminLogin'
import PrivateAdminRoute from './components/admin/PrivateAdminRoute'

const App = () => {
  const isAdminRoute = useLocation().pathname.startsWith('/admin')

  return (
    <div>
      <Toaster />
      <ScrollToTop />
      <ScrollToHash />
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/team' element={<Team />} />
        <Route path='/abonements' element={<Abonements />} />
        <Route path='/abonements/:abonementId' element={<AbonementPage />} />
        <Route path='/market' element={<Market />} />
        <Route path='/product/:productId' element={<ProductPage />} />

        <Route path='/admin/login' element={<AdminLogin />} />

        <Route element={<PrivateAdminRoute />}>
          <Route path='/admin' element={<Layout />}>
            <Route index element={<Dashboard />} />
            <Route path='list-products' element={<ProductList />} />
            <Route path='add-product' element={<AddProduct />} />

            <Route path='categories' element={<CategoryList />} />
            <Route path='team-list' element={<TeamList />} />
            <Route path='add-trainer' element={<AddTrainer />} />
            <Route path='abonement-list' element={<AbonementList />} />
            <Route path='add-abonement' element={<AddAbonement />} />
          </Route>
        </Route>
      </Routes>
      {!isAdminRoute && <Footer />}
    </div>
  )
}

export default App
