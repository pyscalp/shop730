import React from 'react';
import { motion } from 'framer-motion';
import { useForm } from 'react-hook-form';
import Input from '../components/Input';
import Textarea from '../components/Textarea';
import Button from '../components/Button';
import Card from '../components/Card';
import { Mail, Phone, MapPin } from 'lucide-react';

const Contact = () => {
  const { register, handleSubmit, formState: { errors }, reset } = useForm();

  const onSubmit = (data) => {
    console.log(data);
    alert('Pesan Anda telah terkirim! (Lihat console untuk data)');
    reset();
  };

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
          Hubungi Kami
        </motion.h1>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <motion.section
            variants={sectionVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
          >
            <Card className="p-8">
              <h2 className="text-3xl font-semibold text-secondary mb-6">Kirim Pesan</h2>
              <form onSubmit={handleSubmit(onSubmit)}>
                <Input
                  label="Nama Lengkap"
                  name="fullName"
                  {...register('fullName', { required: 'Nama lengkap wajib diisi' })}
                  error={errors.fullName?.message}
                />
                <Input
                  label="Email"
                  type="email"
                  name="email"
                  {...register('email', {
                    required: 'Email wajib diisi',
                    pattern: {
                      value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                      message: 'Alamat email tidak valid',
                    },
                  })}
                  error={errors.email?.message}
                />
                <Input
                  label="Subjek"
                  name="subject"
                  {...register('subject', { required: 'Subjek wajib diisi' })}
                  error={errors.subject?.message}
                />
                <Textarea
                  label="Pesan Anda"
                  name="message"
                  rows={6}
                  {...register('message', { required: 'Pesan wajib diisi' })}
                  error={errors.message?.message}
                />
                <Button type="submit" variant="primary" className="w-full mt-4">
                  Kirim Pesan
                </Button>
              </form>
            </Card>
          </motion.section>

          {/* Contact Info & Map */}
          <motion.section
            variants={sectionVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
          >
            <Card className="p-8 h-full flex flex-col justify-between">
              <div>
                <h2 className="text-3xl font-semibold text-secondary mb-6">Informasi Kontak</h2>
                <div className="space-y-6 mb-8">
                  <div className="flex items-center">
                    <Mail size={28} className="text-primary mr-4" />
                    <div>
                      <h3 className="font-semibold text-text">Email</h3>
                      <p className="text-lightText">info@tokodzihni.com</p>
                    </div>
                  </div>
                  <div className="flex items-center">
                    <Phone size={28} className="text-primary mr-4" />
                    <div>
                      <h3 className="font-semibold text-text">Telepon</h3>
                      <p className="text-lightText">+62 812-3456-7890</p>
                    </div>
                  </div>
                  <div className="flex items-center">
                    <MapPin size={28} className="text-primary mr-4" />
                    <div>
                      <h3 className="font-semibold text-text">Alamat</h3>
                      <p className="text-lightText">Jl. Contoh No. 123, Kota Jakarta, 12345</p>
                    </div>
                  </div>
                </div>
              </div>
              {/* Map Placeholder */}
              <div className="w-full h-64 bg-gray-200 rounded-lg overflow-hidden flex items-center justify-center text-gray-500 text-center">
                <p>Peta Lokasi (Placeholder)</p>
                {/* In a real app, you'd embed a map here (e.g., Google Maps iframe) */}
              </div>
            </Card>
          </motion.section>
        </div>
      </div>
    </motion.div>
  );
};

export default Contact;