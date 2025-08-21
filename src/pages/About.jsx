import React from 'react';
import { motion } from 'framer-motion';
import SectionHeading from '../components/SectionHeading';
import Card from '../components/Card';
import { teamMembers } from '../utils/constants';
import * as LucideIcons from 'lucide-react';

/**
 * About Us page component.
 */
const About = () => {
  const getLucideIcon = (iconName) => {
    const IconComponent = LucideIcons[iconName];
    return IconComponent ? <IconComponent size={36} className="text-primary mb-4" /> : null;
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

  return (
    <motion.div
      initial="hidden"
      animate="visible"
      variants={containerVariants}
      className="pt-24 pb-16 bg-light"
    >
      <div className="container mx-auto px-4">
        <SectionHeading
          title="Tentang Toko Andi"
          subtitle="Mengenal Lebih Dekat"
        />

        {/* Company Story */}
        <motion.section
          variants={itemVariants}
          className="mb-16 bg-white p-8 rounded-lg shadow-md"
        >
          <h3 className="text-3xl font-bold text-dark mb-6 text-center md:text-left">Kisah Kami</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            <div>
              <p className="text-gray-700 leading-relaxed mb-4">
                Toko Andi didirikan pada tahun 20XX dengan visi untuk menjadi destinasi belanja online terdepan yang menyediakan produk berkualitas tinggi dengan harga terjangkau. Berawal dari sebuah toko kecil, kami tumbuh berkat kepercayaan pelanggan dan komitmen kami terhadap pelayanan prima.
              </p>
              <p className="text-gray-700 leading-relaxed">
                Kami percaya bahwa setiap orang berhak mendapatkan akses mudah ke produk-produk terbaik untuk kebutuhan sehari-hari. Oleh karena itu, kami terus berinovasi dan memperluas jangkauan produk kami, memastikan pengalaman belanja yang nyaman dan memuaskan bagi setiap pelanggan.
              </p>
            </div>
            <motion.img
              src="/images/gallery-3.svg" // Using an existing placeholder for illustration
              alt="Toko Andi Story"
              className="w-full h-64 object-cover rounded-lg shadow-lg"
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ duration: 0.8 }}
            />
          </div>
        </motion.section>

        {/* Mission & Values */}
        <motion.section
          variants={itemVariants}
          className="mb-16"
        >
          <SectionHeading
            title="Misi & Nilai Kami"
            subtitle="Pilar Toko Andi"
            className="mb-8"
          />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card animationProps={{ initial: { opacity: 0, y: 20 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true, amount: 0.3 }, transition: { duration: 0.6, delay: 0.1 } }}>
              {getLucideIcon('Heart')}
              <h4 className="text-xl font-semibold text-dark mb-2">Pelayanan Prima</h4>
              <p className="text-gray-700">Mengutamakan kepuasan pelanggan dengan pelayanan yang ramah, cepat, dan responsif.</p>
            </Card>
            <Card animationProps={{ initial: { opacity: 0, y: 20 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true, amount: 0.3 }, transition: { duration: 0.6, delay: 0.2 } }}>
              {getLucideIcon('Package')}
              <h4 className="text-xl font-semibold text-dark mb-2">Kualitas Terjamin</h4>
              <p className="text-gray-700">Menyediakan produk-produk pilihan dengan standar kualitas tertinggi.</p>
            </Card>
            <Card animationProps={{ initial: { opacity: 0, y: 20 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true, amount: 0.3 }, transition: { duration: 0.6, delay: 0.3 } }}>
              {getLucideIcon('Globe')}
              <h4 className="text-xl font-semibold text-dark mb-2">Inovasi Berkelanjutan</h4>
              <p className="text-gray-700">Terus berinovasi untuk memberikan pengalaman belanja yang lebih baik dan relevan.</p>
            </Card>
          </div>
        </motion.section>

        {/* Our Team */}
        <motion.section
          variants={itemVariants}
        >
          <SectionHeading
            title="Tim Kami"
            subtitle="Wajah di Balik Toko Andi"
            className="mb-8"
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
            {teamMembers.map((member, index) => (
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
                <img
                  src={member.image}
                  alt={member.name}
                  className="w-32 h-32 rounded-full mx-auto mb-4 object-cover border-4 border-primary"
                  loading="lazy"
                />
                <h4 className="text-xl font-semibold text-dark mb-1">{member.name}</h4>
                <p className="text-primary text-sm">{member.role}</p>
              </Card>
            ))}
          </div>
        </motion.section>
      </div>
    </motion.div>
  );
};

export default About;