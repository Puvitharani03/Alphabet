import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Button } from '../components/Button';

export const Welcome = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-[80vh] text-center">
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="bg-white/30 backdrop-blur-md p-8 md:p-12 rounded-3xl shadow-xl max-w-2xl w-full border-4 border-white/50"
      >
        <motion.h1 
          className="text-5xl md:text-7xl font-black text-white mb-6 drop-shadow-lg"
          animate={{ scale: [1, 1.05, 1] }}
          transition={{ repeat: Infinity, duration: 3 }}
        >
          Learn A-B-C!
        </motion.h1>
        
        <p className="text-xl md:text-2xl text-indigo-900 mb-10 font-medium">
          Join the magical adventure to learn the alphabet with fun animations and sounds!
        </p>

        <div className="flex flex-col md:flex-row gap-6 justify-center">
          <Link to="/signup">
            <Button size="lg" variant="primary">
              Start Adventure! 🚀
            </Button>
          </Link>
          <Link to="/login">
            <Button size="lg" variant="secondary">
              I have an account 🔑
            </Button>
          </Link>
        </div>

        <div className="mt-12 flex justify-center gap-4 text-6xl opacity-80">
          <motion.div animate={{ y: [0, -20, 0] }} transition={{ duration: 2, repeat: Infinity }}>🍎</motion.div>
          <motion.div animate={{ y: [0, -20, 0] }} transition={{ duration: 2, delay: 0.2, repeat: Infinity }}>🦖</motion.div>
          <motion.div animate={{ y: [0, -20, 0] }} transition={{ duration: 2, delay: 0.4, repeat: Infinity }}>🚀</motion.div>
        </div>
      </motion.div>
    </div>
  );
};
