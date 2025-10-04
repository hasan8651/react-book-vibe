import { NavLink, Link } from "react-router-dom";

const active =
  "text-green-600 bg-white border-1 border-green-600 hover:bg-green-300 px-3 py-2 rounded-md transition";
const base =
  "text-black hover:text-gray-600 px-3 py-2 rounded-md transition";

export default function Navbar() {
  return (
    <header className="border-b  ">
      <div className="container flex items-center justify-between py-4 gap-3">
        <Link to="/" className="text-2xl font-semibold">Book Vibe</Link>

        <nav className="hidden md:flex items-center gap-1">
          <NavLink to="/" end className={({ isActive }) => (isActive ? active : base)}>
            Home
          </NavLink>
          <NavLink to="/listed-books" className={({ isActive }) => (isActive ? active : base)}>
            Listed Books
          </NavLink>
          <NavLink to="/pages-to-read" className={({ isActive }) => (isActive ? active : base)}>
            Pages to Read
          </NavLink>
        </nav>

        <div className="hidden md:flex gap-2">
          <button className="px-4 py-2 rounded-md bg-green-600 text-white hover:bg-green-300">Sign In</button>
          <button className="px-4 py-2 rounded-md bg-blue-600 hover:bg-blue-300">Sign Up</button>
        </div>
        <button className="md:hidden px-3 py-2 rounded border">Menu</button>
      </div>
    </header>
  );
}
