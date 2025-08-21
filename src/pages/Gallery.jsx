import React from 'react';
import { motion } from 'framer-motion';
import GalleryGrid from '../components/GalleryGrid';

const Gallery = () => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      className="py-16 px-6 md:px-12 bg-background"
    >
      <div className="container mx-auto">
        <motion.h1
          className="text-5xl font-display text-center text-primary mb-12"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          Koleksi Pakaian Anak Kami
        </motion.h1>

        {/* Categories (Simple Placeholder) */}
        <motion.div
          className="flex flex-wrap justify-center gap-4 mb-12"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.6 }}
        >
          <button className="px-6 py-2 rounded-full bg-primary text-white font-semibold hover:bg-secondary transition-colors duration-300">
            Semua
          </button>
          <button className="px-6 py-2 rounded-full bg-white border border-gray-300 text-text font-semibold hover:bg-gray-100 transition-colors duration-300">
            Bayi
          </button>
          <button className="px-6 py-2 rounded-full bg-white border border-gray-300 text-text font-semibold hover:bg-gray-100 transition-colors duration-300">
            Balita
          </button>
          <button className="px-6 py-2 rounded-full bg-white border border-gray-300 text-text font-semibold hover:bg-gray-100 transition-colors duration-300">
            Anak-anak
          </button>
          <button className="px-6 py-2 rounded-full bg-white border border-gray-300 text-text font-semibold hover:bg-gray-100 transition-colors duration-300">
            Pakaian Pesta
          </button>
        </motion.div>

        <GalleryGrid />
      </div>
    </motion.div>
  );
};

export default Gallery;