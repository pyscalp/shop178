import React from 'react';
import { motion } from 'framer-motion';

/**
 * Reusable component for section headings with animation.
 * @param {object} props - Component props.
 * @param {string} props.title - The main title of the section.
 * @param {string} [props.subtitle] - An optional subtitle for the section.
 * @param {string} [props.className=''] - Additional CSS classes for the container.
 */
const SectionHeading = ({ title, subtitle, className = '' }) => {
  return (
    <div className={`text-center mb-12 ${className}`}>
      {subtitle && (
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-primary text-lg font-semibold mb-2"
        >
          {subtitle}
        </motion.p>
      )}
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 0.6, delay: 0.2 }}
        className="text-4xl font-bold text-dark mb-4"
      >
        {title}
      </motion.h2>
      <motion.div
        initial={{ opacity: 0, scaleX: 0 }}
        whileInView={{ opacity: 1, scaleX: 1 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 0.6, delay: 0.3 }}
        className="w-24 h-1 bg-primary mx-auto rounded-full"
      ></motion.div>
    </div>
  );
};

export default SectionHeading;