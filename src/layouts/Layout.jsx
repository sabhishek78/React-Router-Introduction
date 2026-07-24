import { Outlet, NavLink } from "react-router-dom";

export default function Layout() {
  return (
    <>
      <nav>
        <NavLink to="/">Home</NavLink>

        {" | "}

        <NavLink to="/about">About</NavLink>

        {" | "}

        <NavLink to="/contact">Contact</NavLink>
        {" | "}

        <NavLink to="/product">Product</NavLink>
        {" | "}

        <NavLink to="/services">Services</NavLink>
      </nav>

      <hr />

      <Outlet />

      <hr />

      <footer>
        <p>© 2026 My Website</p>
      </footer>
    </>
  );
}