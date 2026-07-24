import { Routes, Route, Link } from 'react-router-dom';

import Home from './pages/Home';
import About from './pages/About';
import Contact from './pages/Contact';
import Services from './pages/Services';
import Product from './pages/Product';

function App() {
  return (
    <>
    <nav>
      <Link to="/">Home</Link>
      {" | "}
      <Link to="/about">About</Link>
       {" | "}
      <Link to="/contact">Contact</Link>
       {" | "}
      <Link to="/product">Product</Link>
       {" | "}
      <Link to="/services">Services</Link>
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