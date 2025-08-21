import React from 'react';
import { useFormContext } from 'react-hook-form';

/**
 * Reusable FormInput component integrated with React Hook Form.
 * @param {object} props - Component props.
 * @param {string} props.name - The name of the input field (for React Hook Form).
 * @param {string} props.label - The label for the input field.
 * @param {string} [props.type='text'] - The HTML input type.
 * @param {string} [props.placeholder=''] - The placeholder text.
 * @param {string} [props.className=''] - Additional CSS classes for the input.
 * @param {boolean} [props.isTextArea=false] - If true, renders a textarea instead of input.
 */
const FormInput = ({ name, label, type = 'text', placeholder = '', className = '', isTextArea = false }) => {
  const { register, formState: { errors } } = useFormContext();
  const error = errors[name];

  return (
    <div className="mb-4">
      <label htmlFor={name} className="block text-gray-700 text-sm font-bold mb-2">
        {label}
      </label>
      {isTextArea ? (
        <textarea
          id={name}
          {...register(name)}
          placeholder={placeholder}
          className={`shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline ${error ? 'border-red-500' : ''} ${className}`}
          rows="4"
        ></textarea>
      ) : (
        <input
          id={name}
          type={type}
          {...register(name)}
          placeholder={placeholder}
          className={`shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline ${error ? 'border-red-500' : ''} ${className}`}
        />
      )}
      {error && <p className="text-red-500 text-xs italic mt-1">{error.message}</p>}
    </div>
  );
};

export default FormInput;