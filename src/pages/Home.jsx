import React from 'react';
import HeroSection from '../components/HeroSection';
import ServiceCard from '../components/ServiceCard';
import TestimonialCard from '../components/TestimonialCard';
import Button from '../components/Button';
import { servicesData, testimonialsData } from '../utils/constants';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const Home = () => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
    >
      <HeroSection />

      {/* Services Preview Section */}
      <section className="py-16 px-6 md:px-12 bg-background">
        <div className="container mx-auto text-center">
          <h2 className="text-4xl font-display text-primary mb-12">Mengapa Memilih Kami?</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {servicesData.slice(0, 3).map((service, index) => (
              <ServiceCard key={index} icon={service.icon} title={service.title} description={service.description} />
            ))}
          </div>
          <div className="mt-12">
            <Link to="/services">
              <Button variant="outline">Lihat Semua Layanan</Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-16 px-6 md:px-12 bg-secondary text-white">
        <div className="container mx-auto text-center">
          <h2 className="text-4xl font-display text-accent mb-12">Apa Kata Pelanggan Kami?</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {testimonialsData.map((testimonial, index) => (
              <TestimonialCard
                key={index}
                quote={testimonial.quote}
                author={testimonial.author}
                position={testimonial.position}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action Section */}
      <section className="py-16 px-6 md:px-12 bg-primary text-white text-center">
        <div className="container mx-auto">
          <h2 className="text-4xl font-display mb-6">Siap Berbelanja?</h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            Jelajahi koleksi terbaru kami dan berikan yang terbaik untuk buah hati Anda.
          </p>
          <Link to="/gallery">
            <Button variant="outline" className="border-white text-white hover:bg-white hover:text-primary">
              Mulai Belanja Sekarang
            </Button>
          </Link>
        </div>
      </section>
    </motion.div>
  );
};

export default Home;