import React from 'react';
import { motion } from 'framer-motion';
import SectionHeading from '../components/SectionHeading';
import Card from '../components/Card';
import Button from '../components/Button';
import * as LucideIcons from 'lucide-react';

/**
 * Services page component.
 */
const Services = () => {
  const getLucideIcon = (iconName) => {
    const IconComponent = LucideIcons[iconName];
    return IconComponent ? <IconComponent size={48} className="text-primary mb-4" /> : null;
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  };

  const serviceCategories = [
    {
      title: 'Produk Rumah Tangga',
      description: 'Segala kebutuhan untuk kenyamanan rumah Anda, mulai dari peralatan dapur hingga kebersihan.',
      icon: 'Home',
      features: ['Peralatan Masak', 'Pembersih', 'Dekorasi Rumah', 'Perlengkapan Tidur'],
    },
    {
      title: 'Kebutuhan Pokok',
      description: 'Sembako lengkap dan segar untuk memenuhi kebutuhan pangan sehari-hari keluarga Anda.',
      icon: 'Package',
      features: ['Beras & Minyak', 'Gula & Garam', 'Mie Instan', 'Minuman Kemasan'],
    },
    {
      title: 'Elektronik & Gadget',
      description: 'Pilihan gadget dan elektronik terbaru dengan garansi resmi dan harga terbaik.',
      icon: 'Monitor',
      features: ['Smartphone', 'Laptop', 'Aksesoris Komputer', 'Peralatan Audio'],
    },
    {
      title: 'Fashion & Aksesoris',
      description: 'Tampil gaya dengan koleksi fashion terbaru untuk pria, wanita, dan anak-anak.',
      icon: 'Shirt', // Using Shirt as a suitable icon
      features: ['Pakaian Pria', 'Pakaian Wanita', 'Pakaian Anak', 'Tas & Sepatu'],
    },
  ];

  const pricingTiers = [
    {
      name: 'Basic',
      price: 'Gratis',
      description: 'Akses dasar ke katalog produk kami.',
      features: ['Lihat Produk', 'Buat Akun', 'Daftar Wishlist'],
      buttonText: 'Mulai Belanja',
    },
    {
      name: 'Premium',
      price: 'Rp 50.000/bln',
      description: 'Manfaat ekstra untuk pengalaman belanja yang lebih baik.',
      features: ['Semua Fitur Basic', 'Diskon Eksklusif', 'Prioritas Pengiriman', 'Dukungan Pelanggan 24/7'],
      buttonText: 'Pilih Paket Premium',
      isFeatured: true,
    },
    {
      name: 'Business',
      price: 'Hubungi Kami',
      description: 'Solusi khusus untuk kebutuhan bisnis dan grosir.',
      features: ['Semua Fitur Premium', 'Harga Grosir', 'Manajer Akun Khusus', 'Integrasi API'],
      buttonText: 'Konsultasi Bisnis',
    },
  ];

  return (
    <motion.div
      initial="hidden"
      animate="visible"
      variants={containerVariants}
      className="pt-24 pb-16 bg-light"
    >
      <div className="container mx-auto px-4">
        <SectionHeading
          title="Layanan Kami"
          subtitle="Berbagai Kemudahan untuk Anda"
        />

        {/* Service Categories */}
        <motion.section
          variants={itemVariants}
          className="mb-16"
        >
          <h3 className="text-3xl font-bold text-dark text-center mb-8">Kategori Produk Utama</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {serviceCategories.map((category, index) => (
              <Card
                key={index}
                className="text-center"
                animationProps={{
                  initial: { opacity: 0, y: 20 },
                  whileInView: { opacity: 1, y: 0 },
                  viewport: { once: true, amount: 0.3 },
                  transition: { duration: 0.6, delay: index * 0.1 }
                }}
              >
                {getLucideIcon(category.icon)}
                <h4 className="text-xl font-semibold text-dark mb-2">{category.title}</h4>
                <p className="text-gray-700 mb-4">{category.description}</p>
                <ul className="text-left text-gray-600 space-y-1">
                  {category.features.map((feature, i) => (
                    <li key={i} className="flex items-center">
                      <LucideIcons.Check size={18} className="text-secondary mr-2" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </Card>
            ))}
          </div>
        </motion.section>

        {/* Pricing Section */}
        <motion.section
          variants={itemVariants}
        >
          <SectionHeading
            title="Pilihan Paket Layanan"
            subtitle="Sesuai Kebutuhan Anda"
            className="mb-8"
          />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {pricingTiers.map((tier, index) => (
              <Card
                key={index}
                className={`text-center p-8 ${tier.isFeatured ? 'border-4 border-primary shadow-lg scale-105' : ''}`}
                animationProps={{
                  initial: { opacity: 0, y: 20 },
                  whileInView: { opacity: 1, y: 0 },
                  viewport: { once: true, amount: 0.3 },
                  transition: { duration: 0.6, delay: index * 0.1 }
                }}
              >
                <h4 className={`text-2xl font-bold mb-2 ${tier.isFeatured ? 'text-primary' : 'text-dark'}`}>{tier.name}</h4>
                <p className="text-gray-600 mb-4">{tier.description}</p>
                <div className="text-4xl font-extrabold text-dark mb-6">
                  {tier.price}
                </div>
                <ul className="text-left text-gray-700 space-y-2 mb-8">
                  {tier.features.map((feature, i) => (
                    <li key={i} className="flex items-center">
                      <LucideIcons.CheckCircle size={20} className="text-secondary mr-2" />
                      {feature}
                    </li>
                  ))}
                </ul>
                <Button variant={tier.isFeatured ? 'primary' : 'outline'} className="w-full">
                  {tier.buttonText}
                </Button>
              </Card>
            ))}
          </div>
        </motion.section>
      </div>
    </motion.div>
  );
};

export default Services;