import React from 'react';
import { motion } from 'framer-motion';
import ServiceCard from '../components/ServiceCard';
import Card from '../components/Card';
import Button from '../components/Button';
import { servicesData } from '../utils/constants';
import { Check } from 'lucide-react';

const Services = () => {
  const sectionVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } },
  };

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
          Layanan Kami
        </motion.h1>

        {/* Core Services */}
        <motion.section
          className="mb-16"
          variants={sectionVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
        >
          <h2 className="text-3xl font-semibold text-secondary mb-8 text-center">Penawaran Utama</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {servicesData.map((service, index) => (
              <ServiceCard key={index} icon={service.icon} title={service.title} description={service.description} />
            ))}
          </div>
        </motion.section>

        {/* Pricing Plans */}
        <motion.section
          className="mb-16"
          variants={sectionVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
        >
          <h2 className="text-3xl font-semibold text-secondary mb-8 text-center">Paket Belanja Kami</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Basic Plan */}
            <Card className="p-8 text-center flex flex-col justify-between">
              <div>
                <h3 className="text-2xl font-semibold text-primary mb-4">Paket Ceria</h3>
                <p className="text-5xl font-bold text-text mb-4">Rp 250K</p>
                <p className="text-lightText mb-6">Cocok untuk kebutuhan dasar si kecil.</p>
                <ul className="text-left space-y-2 mb-8">
                  <li className="flex items-center text-lightText"><Check size={20} className="text-primary mr-2" /> 1 Set Pakaian Harian</li>
                  <li className="flex items-center text-lightText"><Check size={20} className="text-primary mr-2" /> Bahan Katun Premium</li>
                  <li className="flex items-center text-lightText"><Check size={20} className="text-primary mr-2" /> Garansi Kualitas</li>
                </ul>
              </div>
              <Button variant="primary" className="w-full">Pilih Paket</Button>
            </Card>

            {/* Premium Plan */}
            <Card className="p-8 text-center flex flex-col justify-between border-2 border-primary shadow-xl">
              <div>
                <h3 className="text-2xl font-semibold text-white bg-primary py-2 rounded-t-lg -mx-8 -mt-8 mb-4">Paket Bahagia</h3>
                <p className="text-5xl font-bold text-text mb-4">Rp 500K</p>
                <p className="text-lightText mb-6">Pilihan terbaik untuk gaya dan kenyamanan.</p>
                <ul className="text-left space-y-2 mb-8">
                  <li className="flex items-center text-lightText"><Check size={20} className="text-primary mr-2" /> 3 Set Pakaian Harian</li>
                  <li className="flex items-center text-lightText"><Check size={20} className="text-primary mr-2" /> 1 Pakaian Pesta/Khusus</li>
                  <li className="flex items-center text-lightText"><Check size={20} className="text-primary mr-2" /> Bahan Katun Organik</li>
                  <li className="flex items-center text-lightText"><Check size={20} className="text-primary mr-2" /> Garansi Kualitas & Tukar Ukuran</li>
                </ul>
              </div>
              <Button variant="secondary" className="w-full">Pilih Paket</Button>
            </Card>

            {/* Deluxe Plan */}
            <Card className="p-8 text-center flex flex-col justify-between">
              <div>
                <h3 className="text-2xl font-semibold text-primary mb-4">Paket Istimewa</h3>
                <p className="text-5xl font-bold text-text mb-4">Rp 750K</p>
                <p className="text-lightText mb-6">Koleksi lengkap untuk setiap kesempatan.</p>
                <ul className="text-left space-y-2 mb-8">
                  <li className="flex items-center text-lightText"><Check size={20} className="text-primary mr-2" /> 5 Set Pakaian Harian</li>
                  <li className="flex items-center text-lightText"><Check size={20} className="text-primary mr-2" /> 2 Pakaian Pesta/Khusus</li>
                  <li className="flex items-center text-lightText"><Check size={20} className="text-primary mr-2" /> Bahan Katun Organik Premium</li>
                  <li className="flex items-center text-lightText"><Check size={20} className="text-primary mr-2" /> Konsultasi Gaya Personal</li>
                  <li className="flex items-center text-lightText"><Check size={20} className="text-primary mr-2" /> Garansi Kualitas & Tukar Ukuran</li>
                </ul>
              </div>
              <Button variant="primary" className="w-full">Pilih Paket</Button>
            </Card>
          </div>
        </motion.section>

        {/* Features Section */}
        <motion.section
          variants={sectionVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
        >
          <h2 className="text-3xl font-semibold text-secondary mb-8 text-center">Fitur Unggulan Kami</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <Card className="p-6">
              <h3 className="text-xl font-semibold text-text mb-3 flex items-center"><Check size={24} className="text-primary mr-2" /> Bahan Ramah Kulit</h3>
              <p className="text-lightText">Kami hanya menggunakan bahan-bahan alami dan hipoalergenik yang lembut di kulit bayi dan anak-anak.</p>
            </Card>
            <Card className="p-6">
              <h3 className="text-xl font-semibold text-text mb-3 flex items-center"><Check size={24} className="text-primary mr-2" /> Desain Ergonomis</h3>
              <p className="text-lightText">Pakaian dirancang untuk kebebasan bergerak, memastikan anak tetap nyaman saat bermain dan beraktivitas.</p>
            </Card>
            <Card className="p-6">
              <h3 className="text-xl font-semibold text-text mb-3 flex items-center"><Check size={24} className="text-primary mr-2" /> Motif Ceria & Edukatif</h3>
              <p className="text-lightText">Motif yang menarik dan terkadang memiliki unsur edukasi untuk merangsang imajinasi anak.</p>
            </Card>
            <Card className="p-6">
              <h3 className="text-xl font-semibold text-text mb-3 flex items-center"><Check size={24} className="text-primary mr-2" /> Produksi Berkelanjutan</h3>
              <p className="text-lightText">Kami berkomitmen pada praktik produksi yang etis dan ramah lingkungan.</p>
            </Card>
          </div>
        </motion.section>
      </div>
    </motion.div>
  );
};

export default Services;