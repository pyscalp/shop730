import React from 'react';
import { NavLink } from 'react-router-dom';
import { Globe, MessageCircle, Phone } from 'lucide-react'; // Using allowed icons for social/contact

const Footer = () => {
  return (
    <footer className="bg-secondary text-white py-12 px-6 md:px-12">
      <div className="container mx-auto grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-8">
        {/* Brand Info */}
        <div className="space-y-4">
          <h3 className="text-2xl font-display text-accent">Toko Dzihni</h3>
          <p className="text-sm text-gray-200">
            Pakaian anak berkualitas tinggi untuk kenyamanan dan gaya si kecil.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="text-xl font-semibold mb-4">Tautan Cepat</h4>
          <ul className="space-y-2">
            <li>
              <NavLink to="/" className="text-gray-200 hover:text-accent transition-colors duration-300">
                Beranda
              </NavLink>
            </li>
            <li>
              <NavLink to="/about" className="text-gray-200 hover:text-accent transition-colors duration-300">
                Tentang Kami
              </NavLink>
            </li>
            <li>
              <NavLink to="/services" className="text-gray-200 hover:text-accent transition-colors duration-300">
                Layanan
              </NavLink>
            </li>
            <li>
              <NavLink to="/gallery" className="text-gray-200 hover:text-accent transition-colors duration-300">
                Galeri
              </NavLink>
            </li>
            <li>
              <NavLink to="/contact" className="text-gray-200 hover:text-accent transition-colors duration-300">
                Kontak
              </NavLink>
            </li>
          </ul>
        </div>

        {/* Contact Info */}
        <div>
          <h4 className="text-xl font-semibold mb-4">Hubungi Kami</h4>
          <ul className="space-y-2 text-gray-200">
            <li className="flex items-center">
              <Phone size={20} className="mr-2 text-accent" />
              <span>+62 812-3456-7890</span>
            </li>
            <li className="flex items-center">
              <MessageCircle size={20} className="mr-2 text-accent" />
              <span>info@tokodzihni.com</span>
            </li>
            <li className="flex items-center">
              <Globe size={20} className="mr-2 text-accent" />
              <span>Jl. Contoh No. 123, Jakarta</span>
            </li>
          </ul>
        </div>

        {/* Social Media */}
        <div className="md:col-span-1 lg:col-span-1">
          <h4 className="text-xl font-semibold mb-4">Ikuti Kami</h4>
          <div className="flex space-x-4">
            <a href="#" className="text-gray-200 hover:text-accent transition-colors duration-300">
              <Globe size={28} /> {/* Placeholder for social media */}
            </a>
            <a href="#" className="text-gray-200 hover:text-accent transition-colors duration-300">
              <MessageCircle size={28} /> {/* Placeholder for social media */}
            </a>
            <a href="#" className="text-gray-200 hover:text-accent transition-colors duration-300">
              <Phone size={28} /> {/* Placeholder for social media */}
            </a>
          </div>
        </div>
      </div>

      <div className="border-t border-gray-700 mt-8 pt-8 text-center text-sm text-gray-300">
        &copy; {new Date().getFullYear()} Toko Baju Anak Dzihni. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;