import { Routes, Route, NavLink } from 'react-router-dom';

import Home from './pages/Home';
import About from './pages/About';
import Contact from './pages/Contact';
import Services from './pages/Services';
import Product from './pages/Product';
import './App.css';

function App() {
  return (
    <>
      <nav>
        <NavLink to="/" className={({ isActive }) =>
          isActive ? "active" : ""
        }> 🏠 Home</NavLink>
        {" | "}
        <NavLink to="/about" className={({ isActive }) =>
          isActive ? "active" : ""
        }> 📞About</NavLink>
        {" | "}
        <NavLink to="/contact" className={({ isActive }) =>
          isActive ? "active" : ""
        }>📞 Contact</NavLink>
        {" | "}
        <NavLink to="/product" className={({ isActive }) =>
          isActive ? "active" : ""
        }>📦 Product</NavLink>
        {" | "}
        <NavLink to="/services" className={({ isActive }) =>
          isActive ? "active" : ""
        }> 📞Services</NavLink>
      </nav>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/product" element={<Product />} />
        <Route path="/services" element={<Services />} />
      </Routes>
    </>

  )
}

export default App;