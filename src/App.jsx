import './App.css'
import Home from './Pages/Home'
import About from './Pages/About'
import Wishlist from './Pages/Wishlist'
import Cart from './Pages/Cart'
import { Routes,Route } from 'react-router-dom'
import Navbar from './Pages/Navbar'
import { useState } from 'react'
import ProductDetail from './Pages/ProductDetail'
function App() {
  const [wishlist,setWishlist]=useState([])
  const handlewishlist=(product)=>{
    const exists=wishlist.find((item)=>item.id===product.id)
    if(!exists){
      setWishlist([...wishlist,product])
    }
  }
  const handleDelete=(product)=>{
    setWishlist(wishlist.filter((item)=>item.id !==product.id))
  }
  return (
    <>
    <Navbar/>
      <Routes>
        <Route path='/' element={<Home handlewishlist={handlewishlist} wishlist={wishlist}/>}/>
        <Route path='/wishlist' element={<Wishlist wishlist={wishlist} handleDelete={handleDelete}/>}/>
        <Route path='/about' element={<About/>}/>
        <Route path='/cart' element={<Cart/>}/>
        <Route path='/product/:id' element={<ProductDetail/>}/>
      </Routes>
    </>
  )
}

export default App
