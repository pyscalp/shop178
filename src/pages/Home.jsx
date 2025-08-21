import React from 'react';
import { motion } from 'framer-motion';
import Button from '../components/Button';
import SectionHeading from '../components/SectionHeading';
import Card from '../components/Card';
import { servicesData, testimonialsData } from '../utils/constants';
import { Link } from 'react-router-dom';
import * as LucideIcons from 'lucide-react';

/**
 * Home page component.
 */
const Home = () => {
  const getLucideIcon = (iconName) => {
    const IconComponent = LucideIcons[iconName];
    return IconComponent ? <IconComponent size={48} className="text-primary mb-4" /> : null;
  };

  const heroVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: "easeOut",
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  };

  return (
    <div className="bg-light">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center text-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary to-blue-400 opacity-90"></div>
        <div className="absolute inset-0 bg-[url('/images/gallery-1.svg')] bg-cover bg-center opacity-10 mix-blend-multiply"></div> {/* Subtle background image */}

        <motion.div
          className="relative z-10 text-white px-4 max-w-4xl mx-auto"
          initial="hidden"
          animate="visible"
          variants={heroVariants}
        >
          <motion.h1
            className="text-4xl sm:text-5xl lg:text-6xl font-extrabold mb-6 leading-tight"
            variants={itemVariants}
          >
            <span className="block">Solusi Kebutuhan Anda</span>
            <span className="block text-accent">Sehari-hari</span>
          </motion.h1>
          <motion.p
            className="text-lg sm:text-xl mb-8 max-w-2xl mx-auto"
            variants={itemVariants}
          >
            Menyediakan produk berkualitas dengan pelayanan terbaik untuk kenyamanan belanja Anda.
          </motion.p>
          <motion.div variants={itemVariants}>
            <Link to="/services">
              <Button variant="secondary" className="text-lg px-8 py-4">
                Jelajahi Produk
              </Button>
            </Link>
          </motion.div>
        </motion.div>
      </section>

      {/* Services Preview Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <SectionHeading
            title="Layanan Unggulan Kami"
            subtitle="Apa yang Kami Tawarkan"
          />
          <motion.div
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={{
              visible: { transition: { staggerChildren: 0.1 } }
            }}
          >
            {servicesData.map((service, index) => (
              <Card
                key={index}
                className="text-center"
                animationProps={{ variants: itemVariants }}
              >
                {getLucideIcon(service.icon)}
                <h3 className="text-xl font-semibold text-dark mb-2">{service.title}</h3>
                <p className="text-gray-700">{service.description}</p>
              </Card>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-16 bg-gray-100">
        <div className="container mx-auto px-4">
          <SectionHeading
            title="Apa Kata Pelanggan Kami"
            subtitle="Testimoni"
          />
          <motion.div
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={{
              visible: { transition: { staggerChildren: 0.1 } }
            }}
          >
            {testimonialsData.map((testimonial, index) => (
              <Card
                key={index}
                className="flex flex-col items-center text-center p-6"
                animationProps={{ variants: itemVariants }}
              >
                <LucideIcons.Quote size={40} className="text-primary mb-4" />
                <p className="text-gray-700 italic mb-4">"{testimonial.quote}"</p>
                <p className="font-semibold text-dark">{testimonial.name}</p>
                <p className="text-sm text-gray-500">{testimonial.title}</p>
              </Card>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Call to Action Section */}
      <section className="py-20 bg-primary text-white text-center">
        <div className="container mx-auto px-4">
          <motion.h2
            className="text-3xl sm:text-4xl font-bold mb-6"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.6 }}
          >
            Siap Berbelanja?
          </motion.h2>
          <motion.p
            className="text-lg mb-8 max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            Temukan berbagai produk berkualitas dan nikmati pengalaman belanja yang mudah dan menyenangkan di Toko Andi.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <Link to="/contact">
              <Button variant="outline" className="text-white border-white hover:bg-white hover:text-primary text-lg px-8 py-4">
                Hubungi Kami
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Home;