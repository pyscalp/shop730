import React from 'react';
import { motion } from 'framer-motion';

const Button = ({ children, variant = 'primary', className = '', onClick, type = 'button' }) => {
  const baseClasses = 'px-6 py-3 rounded-full font-semibold text-lg transition-all duration-300 ease-in-out';

  const variants = {
    primary: 'bg-primary text-white hover:bg-secondary shadow-lg hover:shadow-xl',
    secondary: 'bg-secondary text-white hover:bg-primary shadow-lg hover:shadow-xl',
    outline: 'bg-transparent border-2 border-primary text-primary hover:bg-primary hover:text-white',
  };

  return (
    <motion.button
      type={type}
      className={`${baseClasses} ${variants[variant]} ${className}`}
      onClick={onClick}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
    >
      {children}
    </motion.button>
  );
};

export default Button;