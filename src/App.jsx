import './App.css'
import Navbar from './component/Navbar'
import {Routes, Route} from 'react-router-dom'
import Article from './pages/Article'
import Shop from './pages/Shop'
import ProductDetail from './pages/ProductDetail'
import About from './pages/About'
import Home from './pages/Home'
import Footer from './component/Footer'

function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/article" element={<Article />} />
        <Route path="/shop" element={<Shop />} />
        <Route path="/productdetail" element={<ProductDetail />} />
        <Route path="/about" element={<About />} />
      </Routes>
      <Footer/>
    </>
  )
}

export default App
