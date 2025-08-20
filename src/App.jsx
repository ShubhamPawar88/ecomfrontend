import { BrowserRouter, Route, Routes } from 'react-router-dom'
import './App.css'
import Header from './assets/Header'
import Signup from './assets/Signup'
import Home from './assets/Home'
import Signin from './assets/Signin'
import Cartitems from './assets/Cartitems'
import Forgotpassword from './assets/Forgotpassword'
import PrivateRoute from './assets/PrivateRoutes'
import Dashboard from './user/Dashboard'
import AdminRoute from './assets/AdminRoutes'
import AdminDashboard from './admin/AdminDashbord'
import CreateCategory from './admin/CreateCategory'
import Products from './admin/Products'
import Users from './admin/Users'
import CreateProduct from './admin/CreateProduct'
import UpdateProduct from './admin/UpdateProduct'
import Search from './assets/Search'
function App() {

  return (
    <>
      <BrowserRouter>
      <Header/>
      <Routes>
        <Route path='/' element={<Home/>}/>
        <Route path='/signup' element={<Signup/>}/>
        <Route path='/signin' element={<Signin/>}/>
        <Route path='/signin' element={<Signin/>}/>
        <Route path='/cartitems' element={<Cartitems/>}/>
        <Route path='/forgotpass' element={<Forgotpassword/>}/>
        <Route path='/search' element={<Search/>}/>
        <Route path='/dashboard' element={<PrivateRoute/>}>
        <Route path='user' element={<Dashboard/>}/>
        </Route>

        <Route path='/dashboard' element={<AdminRoute/>}>
        <Route path='admin' element={<AdminDashboard/>}/>
        <Route path='admin/createcategory' element={<CreateCategory/>}/>
        <Route path='admin/createproduct' element={<CreateProduct/>}/>
        <Route path='admin/products' element={<Products/>}/>
        <Route path='admin/UpdateProduct/:slug' element={<UpdateProduct/>}/>
        <Route path='admin/users' element={<Users/>}/>
        </Route>

      </Routes>
      </BrowserRouter>
    </>
  )
}

export default App