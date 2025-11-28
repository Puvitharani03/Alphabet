import React, { useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import confetti from 'canvas-confetti';
import { ArrowLeft, Volume2 } from 'lucide-react';
import { alphabetData } from '../data/letters';
import { AnimatedCharacter } from '../components/AnimatedCharacter';
import { playSound } from '../utils/sound';
import { Button } from '../components/Button';

export const LetterView = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const letterData = alphabetData.find(l => l.char === id);

  useEffect(() => {
    if (letterData) {
      // Trigger confetti on mount
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#FF69B4', '#FFD700', '#00BFFF', '#32CD32']
      });
      
      // Play success sound
      setTimeout(() => playSound('success'), 300);
    }
  }, [letterData]);

  if (!letterData) {
    return (
      <div className="text-center pt-20">
        <h2 className="text-3xl text-white">Oops! Letter not found.</h2>
        <Button onClick={() => navigate('/alphabet')} className="mt-4">Go Back</Button>
      </div>
    );
  }

  const handleSpeak = () => {
    // Simple speech synthesis for the word
    const utterance = new SpeechSynthesisUtterance(`${letterData.char} is for ${letterData.word}`);
    utterance.rate = 0.9;
    utterance.pitch = 1.2;
    window.speechSynthesis.speak(utterance);
  };

  return (
    <div className="max-w-4xl mx-auto">
      <Link to="/alphabet" onClick={() => playSound('slide')}>
        <motion.button 
          whileHover={{ x: -5 }}
          className="flex items-center gap-2 text-white font-bold text-xl mb-8 bg-white/20 px-6 py-3 rounded-full hover:bg-white/30 transition-colors"
        >
          <ArrowLeft size={24} /> Back to Grid
        </motion.button>
      </Link>

      <motion.div 
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className={`
          bg-white rounded-[3rem] p-8 md:p-16 shadow-2xl border-b-[16px] border-black/5
          flex flex-col md:flex-row items-center gap-12 relative overflow-hidden
        `}
      >
        {/* Background decoration */}
        <div className={`absolute top-0 left-0 w-full h-4 bg-gradient-to-r from-transparent via-${letterData.color.replace('bg-', '')} to-transparent opacity-50`} />

        {/* Left Side: The Letter */}
        <div className="flex-1 flex flex-col items-center justify-center">
          <motion.div 
            className={`text-[12rem] md:text-[15rem] leading-none font-black ${letterData.textColor} drop-shadow-2xl`}
            animate={{ 
              rotate: [0, 5, -5, 0],
              scale: [1, 1.05, 1]
            }}
            transition={{ repeat: Infinity, duration: 4 }}
          >
            {letterData.char}
          </motion.div>
          
          <button 
            onClick={handleSpeak}
            className="mt-4 flex items-center gap-2 bg-indigo-100 text-indigo-700 px-6 py-2 rounded-full font-bold hover:bg-indigo-200 transition-colors"
          >
            <Volume2 size={20} /> Tap to hear
          </button>
        </div>

        {/* Right Side: The Animation & Word */}
        <div className="flex-1 flex flex-col items-center text-center z-10">
          <div className="h-64 flex items-center justify-center w-full">
            <AnimatedCharacter 
              emoji={letterData.emoji} 
              animation={letterData.animation} 
            />
          </div>
          
          <motion.h2 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            delay={0.5}
            className={`text-3xl md:text-5xl font-black ${letterData.textColor} mb-4`}
          >
            {letterData.word}
          </motion.h2>
          
          <p className="text-xl text-gray-500 font-medium max-w-xs">
            {letterData.description}
          </p>
        </div>
      </motion.div>

      {/* Next/Prev Navigation (Optional enhancement) */}
      <div className="flex justify-between mt-8 px-4">
        {/* Logic to find prev/next letters could go here, keeping it simple for now */}
      </div>
    </div>
  );
};
