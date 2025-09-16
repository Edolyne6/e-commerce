
import { BrowserRouter } from 'react-router-dom'
import LayoutHandling from "./Layout/Layout";
import EcommerceHero from './Components/Ecommerce'
import './styles/animations.css'
// import './App.css'
import { Route, Routes } from 'react-router-dom'
import ProductCard from './Components/Product';
import Contact from './Components/Contact';
import BlogPage from './Components/Blog';
import Elements from './Components/Element';
import Product1 from './Components/Freeshiping';
import BestSellingProducts from './Components/SellingProduct';
import ShopItem from './Components/Shop';
import Home from './Components/Home';
import KapeePage from './Components/Pages';
import Login from './Components/Login';
import Register from './Components/RegistrationForm';
import Dashboard from './Components/Dashboard';
import Profile from './Components/Profile';
import Orders from './Components/Orders';
import { AuthProvider } from './context/AuthContext';
import { ThemeProvider } from './context/ThemeContext';
function App() {

  return (
    <ThemeProvider>
      <AuthProvider>
        <BrowserRouter>
        <Routes>
          {/* Public routes with layout */}
          <Route path="/" element={<LayoutHandling/>}>
            <Route index element={<EcommerceHero/>}/>
            <Route path="Product" element={<ProductCard />} />
            <Route path="contact" element={<Contact />} />
            <Route path="blog" element={<BlogPage />} />
            <Route path="elements" element={<Elements />} />
            <Route path="freeshipping" element={<Product1 />} />
            <Route path="selling" element={<BestSellingProducts />} />
            <Route path="shop" element={<ShopItem />} />
            <Route path="home" element={<Home />} />
            <Route path="pages" element={<KapeePage/>}/>
          </Route>
          
          {/* Authentication routes (no layout) */}
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          
          {/* Protected routes (no main layout, but with auth) */}
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/orders" element={<Orders />} />
        </Routes>
        </BrowserRouter>
      </AuthProvider>
    </ThemeProvider>
  )
}

export default App
