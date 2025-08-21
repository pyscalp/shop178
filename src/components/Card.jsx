import React from 'react';
import { motion } from 'framer-motion';

/**
 * Reusable Card component for displaying content.
 * @param {object} props - Component props.
 * @param {React.ReactNode} props.children - The content of the card.
 * @param {string} [props.className=''] - Additional CSS classes.
 * @param {object} [props.animationProps={}] - Framer Motion animation properties.
 */
const Card = ({ children, className = '', animationProps = {} }) => {
  return (
    <motion.div
      className={`bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300 ${className}`}
      {...animationProps}
    >
      {children}
    </motion.div>
  );
};

export default Card;