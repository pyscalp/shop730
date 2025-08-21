import React from 'react';
import { motion } from 'framer-motion';
import Button from './Button';
import AnimatedText from './AnimatedText';

const HeroSection = () => {
  return (
    <motion.section
      className="relative h-screen flex items-center justify-center text-center text-white overflow-hidden bg-hero-gradient"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1 }}
    >
      <div className="absolute inset-0 z-0 opacity-20" style={{ backgroundImage: 'url(/images/placeholder-1.svg)', backgroundSize: 'cover', backgroundPosition: 'center' }}></div>
      <div className="relative z-10 p-4 md:p-8 max-w-4xl mx-auto">
        <AnimatedText
          text="Temukan Gaya Terbaik untuk Si Kecil di Toko Baju Anak Dzihni"
          className="text-4xl md:text-6xl lg:text-7xl font-display leading-tight mb-6 drop-shadow-lg"
        />
        <motion.p
          className="text-lg md:text-xl mb-10 max-w-2xl mx-auto drop-shadow-md"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.6 }}
        >
          Koleksi pakaian anak yang nyaman, stylish, dan berkualitas tinggi untuk setiap momen berharga.
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2, duration: 0.6 }}
        >
          <Button variant="secondary" onClick={() => window.location.href = '/gallery'}>
            Jelajahi Koleksi Kami
          </Button>
        </motion.div>
      </div>
    </motion.section>
  );
};

export default HeroSection;