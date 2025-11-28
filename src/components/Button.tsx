import React from 'react';
import { motion } from 'framer-motion';
import { playSound } from '../utils/sound';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'danger';
  size?: 'sm' | 'md' | 'lg';
}

export const Button: React.FC<ButtonProps> = ({ 
  children, 
  className = '', 
  variant = 'primary', 
  size = 'md',
  onClick,
  ...props 
}) => {
  const baseStyles = "rounded-full font-bold shadow-lg transform transition-all focus:outline-none focus:ring-4";
  
  const variants = {
    primary: "bg-yellow-400 hover:bg-yellow-300 text-yellow-900 border-b-4 border-yellow-600 active:border-b-0 active:translate-y-1 focus:ring-yellow-200",
    secondary: "bg-white hover:bg-gray-50 text-gray-800 border-b-4 border-gray-300 active:border-b-0 active:translate-y-1 focus:ring-gray-200",
    danger: "bg-red-400 hover:bg-red-300 text-white border-b-4 border-red-600 active:border-b-0 active:translate-y-1 focus:ring-red-200"
  };

  const sizes = {
    sm: "px-4 py-2 text-sm",
    md: "px-8 py-3 text-lg",
    lg: "px-10 py-4 text-xl w-full"
  };

  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    playSound('pop');
    if (onClick) onClick(e);
  };

  return (
    <motion.button
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`}
      onClick={handleClick}
      {...props}
    >
      {children}
    </motion.button>
  );
};
