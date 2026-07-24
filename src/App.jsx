import { Routes, Route, NavLink } from 'react-router-dom';
import Layout from "./layouts/Layout";
import Home from './pages/Home';
import About from './pages/About';
import Contact from './pages/Contact';
import Services from './pages/Services';
import Product from './pages/Product';
import './App.css';

function App() {
  return (
    <>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="about" element={<About />} />
          <Route path="contact" element={<Contact />} />
          <Route path="product" element={<Product />} />
          <Route path="services" element={<Services />} />
        </Route>
      </Routes>
    </>

  )
}

export default App;