import React from 'react';
import { motion } from 'framer-motion';
import Card from '../components/Card';
import { Users, Heart, Building, Globe } from 'lucide-react'; // Allowed icons

const About = () => {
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
          Tentang Toko Baju Anak Dzihni
        </motion.h1>

        {/* Company Story */}
        <motion.section
          className="mb-16"
          variants={sectionVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
        >
          <Card className="p-8">
            <h2 className="text-3xl font-semibold text-secondary mb-6 text-center">Kisah Kami</h2>
            <p className="text-lg text-lightText mb-4">
              Toko Baju Anak Dzihni lahir dari sebuah impian sederhana: menyediakan pakaian anak yang tidak hanya indah dipandang, tetapi juga nyaman dan aman untuk kulit sensitif si kecil. Dimulai dari kecintaan kami pada dunia anak-anak dan keinginan untuk melihat mereka tumbuh ceria dalam balutan busana terbaik, kami berkomitmen untuk menghadirkan koleksi yang dipilih dengan hati-hati.
            </p>
            <p className="text-lg text-lightText">
              Setiap potong pakaian di Toko Dzihni adalah hasil dari pemilihan bahan berkualitas, desain yang fungsional, dan sentuhan gaya yang modern. Kami percaya bahwa pakaian adalah bagian dari ekspresi diri, bahkan sejak usia dini. Oleh karena itu, kami berdedikasi untuk membantu orang tua menemukan busana yang sempurna untuk setiap petualangan buah hati mereka.
            </p>
          </Card>
        </motion.section>

        {/* Mission & Vision */}
        <motion.section
          className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16"
          variants={sectionVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
        >
          <Card className="p-8">
            <h3 className="text-2xl font-semibold text-primary mb-4 flex items-center">
              <Building size={32} className="mr-3" /> Misi Kami
            </h3>
            <p className="text-lightText">
              Menjadi destinasi utama bagi orang tua yang mencari pakaian anak berkualitas, nyaman, dan stylish, sambil mempromosikan nilai-nilai kebahagiaan dan kepercayaan diri pada anak-anak.
            </p>
          </Card>
          <Card className="p-8">
            <h3 className="text-2xl font-semibold text-primary mb-4 flex items-center">
              <Globe size={32} className="mr-3" /> Visi Kami
            </h3>
            <p className="text-lightText">
              Menciptakan masa depan di mana setiap anak dapat mengekspresikan diri melalui pakaian yang mereka kenakan, dengan rasa nyaman dan bangga.
            </p>
          </Card>
        </motion.section>

        {/* Values */}
        <motion.section
          className="mb-16"
          variants={sectionVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
        >
          <h2 className="text-3xl font-semibold text-secondary mb-8 text-center">Nilai-nilai Kami</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card className="p-6 text-center">
              <Heart size={48} className="text-primary mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-text mb-2">Kualitas & Keamanan</h3>
              <p className="text-lightText">Prioritas utama kami adalah bahan terbaik dan proses produksi yang aman.</p>
            </Card>
            <Card className="p-6 text-center">
              <Users size={48} className="text-primary mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-text mb-2">Kenyamanan Anak</h3>
              <p className="text-lightText">Desain yang memungkinkan anak bergerak bebas dan nyaman sepanjang hari.</p>
            </Card>
            <Card className="p-6 text-center">
              <Globe size={48} className="text-primary mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-text mb-2">Gaya & Inovasi</h3>
              <p className="text-lightText">Mengikuti tren fashion anak terkini dengan sentuhan unik kami.</p>
            </Card>
          </div>
        </motion.section>

        {/* Team (Placeholder) */}
        <motion.section
          variants={sectionVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
        >
          <h2 className="text-3xl font-semibold text-secondary mb-8 text-center">Tim Kami</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <Card className="p-6 text-center">
              <img src="/images/placeholder-1.svg" alt="Team Member 1" className="w-32 h-32 rounded-full mx-auto mb-4 object-cover" />
              <h3 className="text-xl font-semibold text-text">Budi Santoso</h3>
              <p className="text-lightText">Pendiri & CEO</p>
            </Card>
            <Card className="p-6 text-center">
              <img src="/images/placeholder-2.svg" alt="Team Member 2" className="w-32 h-32 rounded-full mx-auto mb-4 object-cover" />
              <h3 className="text-xl font-semibold text-text">Dewi Lestari</h3>
              <p className="text-lightText">Kepala Desainer</p>
            </Card>
            <Card className="p-6 text-center">
              <img src="/images/placeholder-3.svg" alt="Team Member 3" className="w-32 h-32 rounded-full mx-auto mb-4 object-cover" />
              <h3 className="text-xl font-semibold text-text">Rina Amelia</h3>
              <p className="text-lightText">Manajer Operasional</p>
            </Card>
          </div>
        </motion.section>
      </div>
    </motion.div>
  );
};

export default About;