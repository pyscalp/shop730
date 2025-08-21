import React from 'react';
import { motion } from 'framer-motion';

const Card = ({ children, className = '', animate = false }) => {
  const cardVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
  };

  if (animate) {
    return (
      <motion.div
        className={`bg-white p-6 rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300 ${className}`}
        variants={cardVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
      >
        {children}
      </motion.div>
    );
  }

  return (
    <div className={`bg-white p-6 rounded-lg shadow-md ${className}`}>
      {children}
    </div>
  );
};

export default Card;