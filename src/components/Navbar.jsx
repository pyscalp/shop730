import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { Menu, X, ShoppingCart } from 'lucide-react';
import { motion } from 'framer-motion';
import { navLinks } from '../utils/constants';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  const menuVariants = {
    hidden: { opacity: 0, x: "100%" },
    visible: { opacity: 1, x: 0, transition: { type: "spring", stiffness: 100, damping: 20 } },
    exit: { opacity: 0, x: "100%", transition: { duration: 0.3 } }
  };

  return (
    <nav className="bg-white shadow-md py-4 px-6 md:px-12 sticky top-0 z-50">
      <div className="container mx-auto flex justify-between items-center">
        <NavLink to="/" className="text-2xl font-display text-primary hover:text-secondary transition-colors duration-300">
          Toko Dzihni
        </NavLink>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center space-x-8">
          {navLinks.map((link) => (
            <NavLink
              key={link.name}
              to={link.path}
              className={({ isActive }) =>
                `text-lg font-medium text-text hover:text-primary transition-colors duration-300 ${
                  isActive ? 'nav-link-active' : ''
                }`
              }
            >
              {link.name}
            </NavLink>
          ))}
          <button className="relative p-2 rounded-full hover:bg-gray-100 transition-colors duration-300">
            <ShoppingCart className="text-text" size={24} />
            <span className="absolute -top-1 -right-1 bg-accent text-white text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center">
              0
            </span>
          </button>
        </div>

        {/* Mobile Menu Button */}
        <div className="md:hidden flex items-center space-x-4">
          <button className="relative p-2 rounded-full hover:bg-gray-100 transition-colors duration-300">
            <ShoppingCart className="text-text" size={24} />
            <span className="absolute -top-1 -right-1 bg-accent text-white text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center">
              0
            </span>
          </button>
          <button onClick={toggleMenu} className="text-text hover:text-primary transition-colors duration-300">
            {isOpen ? <X size={30} /> : <Menu size={30} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial="hidden"
            animate="visible"
            exit="exit"
            variants={menuVariants}
            className="fixed top-0 right-0 h-full w-full bg-white p-8 shadow-lg flex flex-col items-center justify-center space-y-6 md:hidden z-40"
          >
            <button onClick={toggleMenu} className="absolute top-6 right-6 text-text hover:text-primary">
              <X size={30} />
            </button>
            {navLinks.map((link) => (
              <NavLink
                key={link.name}
                to={link.path}
                onClick={toggleMenu}
                className={({ isActive }) =>
                  `text-3xl font-semibold text-text hover:text-primary transition-colors duration-300 ${
                    isActive ? 'nav-link-active' : ''
                  }`
                }
              >
                {link.name}
              </NavLink>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;