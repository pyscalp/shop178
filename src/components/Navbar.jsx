import React, { useState } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { Menu, X, ShoppingCart } from 'lucide-react';
import { navLinks } from '../utils/constants';
import { motion, AnimatePresence } from 'framer-motion';

/**
 * Navbar component with desktop and mobile navigation.
 */
const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  const closeMenu = () => {
    setIsOpen(false);
  };

  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      <div className="container mx-auto px-4 py-4 flex justify-between items-center">
        {/* Logo */}
        <Link to="/" className="text-2xl font-bold text-primary">
          Toko Andi
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden md:flex space-x-8 items-center">
          {navLinks.map((link) => (
            <NavLink
              key={link.name}
              to={link.path}
              className={({ isActive }) =>
                `text-gray-700 hover:text-primary font-medium transition-colors duration-200 ${
                  isActive ? 'text-primary border-b-2 border-primary' : ''
                }`
              }
            >
              {link.name}
            </NavLink>
          ))}
          <button className="text-gray-700 hover:text-primary transition-colors duration-200" aria-label="Keranjang Belanja">
            <ShoppingCart size={24} />
          </button>
        </div>

        {/* Mobile Menu Button */}
        <div className="md:hidden flex items-center space-x-4">
          <button className="text-gray-700 hover:text-primary" aria-label="Keranjang Belanja">
            <ShoppingCart size={24} />
          </button>
          <button onClick={toggleMenu} className="text-gray-700 hover:text-primary focus:outline-none" aria-label="Toggle Menu">
            {isOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.2 }}
            className="md:hidden bg-white shadow-lg pb-4"
          >
            <div className="flex flex-col items-center space-y-4">
              {navLinks.map((link) => (
                <NavLink
                  key={link.name}
                  to={link.path}
                  onClick={closeMenu}
                  className={({ isActive }) =>
                    `block w-full text-center py-2 text-gray-700 hover:bg-gray-100 ${
                      isActive ? 'text-primary font-semibold bg-gray-50' : ''
                    }`
                  }
                >
                  {link.name}
                </NavLink>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;