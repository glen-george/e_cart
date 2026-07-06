
import './App.css'
import Footer from './Components/Footer'
import Header from './Components/Header'
import Cart from './pages/Cart'
import Home from './pages/Home'
import Wishlist from './pages/Wishlist'
import { Route,Routes } from 'react-router-dom'
import Pnf from "./pages/Pnf"
import ViewProduct from './pages/ViewProduct'

function App() {


  return (
    <>


    <Routes>
      <Route path="/" element={<Home/>} />
       <Route path="/cart" element={<Cart/>} />
        <Route path="/wishlist" element={<Wishlist/>} />
        <Route path='/*' element={<Pnf/>} />
        <Route  path='/view/:id' element={<ViewProduct/>}  />
    </Routes>
    <Footer/>

    </>
  )
}

export default App
