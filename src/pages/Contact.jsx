import React from 'react';
import { motion } from 'framer-motion';
import SectionHeading from '../components/SectionHeading';
import Button from '../components/Button';
import FormInput from '../components/FormInput';
import { useForm, FormProvider } from 'react-hook-form';
import * as LucideIcons from 'lucide-react';

/**
 * Contact Us page component.
 */
const Contact = () => {
  const methods = useForm({
    defaultValues: {
      name: '',
      email: '',
      subject: '',
      message: '',
    },
  });

  const { handleSubmit, reset, formState: { isSubmitting } } = methods;

  const onSubmit = async (data) => {
    console.log('Form submitted:', data);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    alert('Pesan Anda telah terkirim! Kami akan segera menghubungi Anda.');
    reset();
  };

  const getLucideIcon = (iconName) => {
    const IconComponent = LucideIcons[iconName];
    return IconComponent ? <IconComponent size={24} className="text-primary" /> : null;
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
          title="Hubungi Kami"
          subtitle="Kami Siap Membantu Anda"
        />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <motion.div
            variants={itemVariants}
            className="bg-white p-8 rounded-lg shadow-md"
          >
            <h3 className="text-2xl font-bold text-dark mb-6">Kirim Pesan</h3>
            <FormProvider {...methods}>
              <form onSubmit={handleSubmit(onSubmit)}>
                <FormInput
                  name="name"
                  label="Nama Lengkap"
                  placeholder="Masukkan nama Anda"
                  rules={{ required: 'Nama lengkap wajib diisi' }}
                />
                <FormInput
                  name="email"
                  label="Email"
                  type="email"
                  placeholder="Masukkan email Anda"
                  rules={{
                    required: 'Email wajib diisi',
                    pattern: {
                      value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,4}$/i,
                      message: 'Alamat email tidak valid',
                    },
                  }}
                />
                <FormInput
                  name="subject"
                  label="Subjek"
                  placeholder="Subjek pesan Anda"
                  rules={{ required: 'Subjek wajib diisi' }}
                />
                <FormInput
                  name="message"
                  label="Pesan Anda"
                  isTextArea
                  placeholder="Tulis pesan Anda di sini..."
                  rules={{ required: 'Pesan wajib diisi' }}
                />
                <Button type="submit" disabled={isSubmitting} className="w-full mt-4">
                  {isSubmitting ? 'Mengirim...' : 'Kirim Pesan'}
                </Button>
              </form>
            </FormProvider>
          </motion.div>

          {/* Contact Info & Map */}
          <div className="flex flex-col space-y-8">
            <motion.div
              variants={itemVariants}
              className="bg-white p-8 rounded-lg shadow-md"
            >
              <h3 className="text-2xl font-bold text-dark mb-6">Informasi Kontak</h3>
              <div className="space-y-4">
                <div className="flex items-start">
                  {getLucideIcon('MapPin')}
                  <p className="ml-4 text-gray-700">
                    Jl. Contoh No. 123, RT 01/RW 02, Kel. Maju, Kec. Jaya, Kota Contoh, 12345, Indonesia
                  </p>
                </div>
                <div className="flex items-center">
                  {getLucideIcon('Phone')}
                  <p className="ml-4 text-gray-700">(021) 1234 5678</p>
                </div>
                <div className="flex items-center">
                  {getLucideIcon('Mail')}
                  <p className="ml-4 text-gray-700">info@tokoandi.com</p>
                </div>
                <div className="flex items-center">
                  {getLucideIcon('Clock')}
                  <p className="ml-4 text-gray-700">Senin - Jumat: 09:00 - 17:00 WIB</p>
                </div>
              </div>
            </motion.div>

            <motion.div
              variants={itemVariants}
              className="bg-white p-8 rounded-lg shadow-md"
            >
              <h3 className="text-2xl font-bold text-dark mb-6">Lokasi Kami</h3>
              <div className="w-full h-64 bg-gray-200 rounded-lg overflow-hidden flex items-center justify-center text-gray-500 text-center">
                {/* Placeholder for Google Maps iframe */}
                <p>Peta Lokasi (Placeholder)</p>
                {/* Example of how to embed a map (replace with actual iframe) */}
                {/* <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3966.0000000000005!2d106.8271!3d-6.1751!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTPCsDQwJzM2LjAiTiAxMDbCsDQ5JzQyLjAiRQ!5e0!3m2!1sen!2sid!4v1678901234567!5m2!1sen!2sid"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen=""
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                ></iframe> */}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default Contact;