import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { alphabetData } from '../data/letters';
import { playSound } from '../utils/sound';

export const AlphabetGrid = () => {
  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.05
      }
    }
  };

  const item = {
    hidden: { scale: 0, y: 20 },
    show: { scale: 1, y: 0 }
  };

  return (
    <div className="pb-12">
      <div className="text-center mb-10">
        <h1 className="text-4xl md:text-6xl font-black text-white drop-shadow-lg mb-4">
          Pick a Letter!
        </h1>
        <p className="text-white text-xl opacity-90">Click on any block to see the magic ✨</p>
      </div>

      <motion.div 
        variants={container}
        initial="hidden"
        animate="show"
        className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4 md:gap-6"
      >
        {alphabetData.map((letter) => (
          <motion.div key={letter.char} variants={item}>
            <Link 
              to={`/letter/${letter.char}`}
              onClick={() => playSound('pop')}
              className={`
                block aspect-square rounded-3xl shadow-lg border-b-8 
                ${letter.color} border-black/10 
                flex items-center justify-center
                transform transition-transform hover:scale-105 hover:-translate-y-2 active:scale-95 active:translate-y-0
                group relative overflow-hidden
              `}
            >
              <span className="text-6xl md:text-7xl font-black text-white drop-shadow-md group-hover:scale-110 transition-transform duration-300">
                {letter.char}
              </span>
              
              {/* Subtle background decoration */}
              <div className="absolute -bottom-4 -right-4 opacity-20 text-6xl rotate-12">
                {letter.char}
              </div>
            </Link>
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
};
