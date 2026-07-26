import { useState } from "react";

function Navbar() {

  const [open, setOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 w-full bg-white/80 backdrop-blur-md shadow-sm z-50">

      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">

        {/* Logo */}
        <h1 className="text-2xl font-bold text-blue-600">
          Sultan Big
        </h1>


        {/* Desktop Menu */}
        <ul className="hidden md:flex gap-8 text-gray-700 font-medium">

          <li>
            <a href="#home" className="hover:text-blue-600 transition">
              Home
            </a>
          </li>

          <li>
            <a href="#about" className="hover:text-blue-600 transition">
              About
            </a>
          </li>

          <li>
            <a href="#skills" className="hover:text-blue-600 transition">
              Skills
            </a>
          </li>

          <li>
            <a href="#projects" className="hover:text-blue-600 transition">
              Projects
            </a>
          </li>

          <li>
            <a href="#contact" className="hover:text-blue-600 transition">
              Contact
            </a>
          </li>

        </ul>


        {/* Mobile Button */}
        <button
          onClick={() => setOpen(!open)}
          className="md:hidden text-3xl text-gray-700"
        >
          ☰
        </button>

      </div>


      {/* Mobile Menu */}

      {open && (

        <ul className="md:hidden bg-white shadow-md px-6 py-4 space-y-4 text-gray-700 font-medium">

          <li>
            <a href="#home" onClick={() => setOpen(false)}>
              Home
            </a>
          </li>

          <li>
            <a href="#about" onClick={() => setOpen(false)}>
              About
            </a>
          </li>

          <li>
            <a href="#skills" onClick={() => setOpen(false)}>
              Skills
            </a>
          </li>

          <li>
            <a href="#projects" onClick={() => setOpen(false)}>
              Projects
            </a>
          </li>

          <li>
            <a href="#contact" onClick={() => setOpen(false)}>
              Contact
            </a>
          </li>

        </ul>

      )}

    </nav>
  );
}

export default Navbar;