import { Package, Truck, CreditCard, Star, Users, Heart } from 'lucide-react';

export const navLinks = [
  { name: 'Beranda', path: '/' },
  { name: 'Tentang', path: '/about' },
  { name: 'Layanan', path: '/services' },
  { name: 'Galeri', path: '/gallery' },
  { name: 'Kontak', path: '/contact' },
];

export const servicesData = [
  {
    icon: Package,
    title: 'Koleksi Lengkap',
    description: 'Berbagai pilihan pakaian anak dari bayi hingga balita, untuk segala acara.',
  },
  {
    icon: Star,
    title: 'Kualitas Premium',
    description: 'Bahan pilihan yang nyaman, aman, dan tahan lama untuk kulit sensitif anak.',
  },
  {
    icon: Truck,
    title: 'Pengiriman Cepat',
    description: 'Layanan pengiriman yang handal dan cepat ke seluruh wilayah.',
  },
  {
    icon: CreditCard,
    title: 'Pembayaran Aman',
    description: 'Berbagai metode pembayaran yang aman dan terpercaya.',
  },
  {
    icon: Users,
    title: 'Dukungan Pelanggan',
    description: 'Tim kami siap membantu Anda dengan ramah dan profesional.',
  },
  {
    icon: Heart,
    title: 'Desain Unik',
    description: 'Pakaian dengan desain ceria dan motif menarik yang disukai anak-anak.',
  },
];

export const testimonialsData = [
  {
    quote: 'Pakaiannya sangat lembut dan nyaman untuk bayi saya. Desainnya juga lucu-lucu!',
    author: 'Ibu Siti',
    position: 'Pelanggan Setia',
  },
  {
    quote: 'Pengiriman cepat dan kualitas bajunya tidak diragukan lagi. Anak saya suka sekali!',
    author: 'Bapak Budi',
    position: 'Orang Tua Bahagia',
  },
  {
    quote: 'Sangat puas dengan koleksi di Toko Dzihni. Selalu ada yang baru dan menarik.',
    author: 'Kakak Lia',
    position: 'Pembeli Aktif',
  },
];