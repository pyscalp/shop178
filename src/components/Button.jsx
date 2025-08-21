import React from 'react';
import { motion } from 'framer-motion';

/**
 * Reusable Button component with variants and hover effects.
 * @param {object} props - Component props.
 * @param {'primary' | 'secondary' | 'outline'} [props.variant='primary'] - The button style variant.
 * @param {string} [props.className=''] - Additional CSS classes.
 * @param {React.ReactNode} props.children - The content of the button.
 * @param {boolean} [props.disabled=false] - Whether the button is disabled.
 * @param {function} [props.onClick] - Click event handler.
 * @param {'button' | 'submit' | 'reset'} [props.type='button'] - The button type.
 */
const Button = ({ variant = 'primary', className = '', children, disabled = false, onClick, type = 'button' }) => {
  let baseClasses = 'px-6 py-3 rounded-lg font-semibold transition-all duration-300 ease-in-out focus:outline-none focus:ring-2 focus:ring-offset-2';
  let variantClasses = '';

  switch (variant) {
    case 'primary':
      variantClasses = 'bg-primary text-white hover:bg-blue-600 focus:ring-primary';
      break;
    case 'secondary':
      variantClasses = 'bg-secondary text-white hover:bg-green-600 focus:ring-secondary';
      break;
    case 'outline':
      variantClasses = 'bg-transparent border-2 border-primary text-primary hover:bg-primary hover:text-white focus:ring-primary';
      break;
    default:
      variantClasses = 'bg-primary text-white hover:bg-blue-600 focus:ring-primary';
  }

  const disabledClasses = disabled ? 'opacity-50 cursor-not-allowed' : '';

  return (
    <motion.button
      whileHover={{ scale: disabled ? 1 : 1.05 }}
      whileTap={{ scale: disabled ? 1 : 0.95 }}
      className={`${baseClasses} ${variantClasses} ${disabledClasses} ${className}`}
      onClick={onClick}
      disabled={disabled}
      type={type}
    >
      {children}
    </motion.button>
  );
};

export default Button;