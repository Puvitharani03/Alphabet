import React from 'react';
import { motion } from 'framer-motion';

interface AnimatedCharacterProps {
  emoji: string;
  animation: string;
}

// Define variants for different animation types
const variants = {
  bounce: {
    animate: { y: [0, -50, 0], scale: [1, 1.2, 0.9, 1], transition: { repeat: Infinity, duration: 1.5 } }
  },
  wobble: {
    animate: { rotate: [0, -20, 20, -20, 20, 0], transition: { repeat: Infinity, duration: 1.5 } }
  },
  float: {
    animate: { y: [0, -20, 0], transition: { repeat: Infinity, duration: 3, ease: "easeInOut" } }
  },
  shake: {
    animate: { x: [-10, 10, -10, 10, 0], transition: { repeat: Infinity, duration: 0.5 } }
  },
  pulse: {
    animate: { scale: [1, 1.3, 1], transition: { repeat: Infinity, duration: 1 } }
  },
  swim: {
    animate: { x: [-30, 30, -30], rotate: [0, 10, -10, 0], transition: { repeat: Infinity, duration: 4 } }
  },
  jello: {
    animate: { skew: [0, -10, 10, -10, 0], transition: { repeat: Infinity, duration: 1 } }
  },
  pop: {
    animate: { scale: [0.8, 1.2, 0.8], opacity: [0.8, 1, 0.8], transition: { repeat: Infinity, duration: 0.8 } }
  },
  melt: {
    animate: { scaleY: [1, 0.6, 1], scaleX: [1, 1.2, 1], originY: 1, transition: { repeat: Infinity, duration: 2 } }
  },
  zoom: {
    animate: { scale: [1, 2, 1], transition: { repeat: Infinity, duration: 2 } }
  },
  hop: {
    animate: { y: [0, -100, 0], transition: { repeat: Infinity, duration: 0.8, ease: "easeOut" } }
  },
  glow: {
    animate: { filter: ["brightness(1)", "brightness(1.5)", "brightness(1)"], transition: { repeat: Infinity, duration: 1.5 } }
  },
  spin: {
    animate: { rotate: 360, transition: { repeat: Infinity, duration: 2, ease: "linear" } }
  },
  slice: {
    animate: { x: [0, 100, -100, 0], rotate: [0, 360, -360, 0], transition: { duration: 1, repeat: Infinity, repeatDelay: 1 } }
  },
  wiggle: {
    animate: { rotate: [0, 15, -15, 15, 0], transition: { repeat: Infinity, duration: 1 } }
  },
  rotate: {
    animate: { rotate: 360, transition: { repeat: Infinity, duration: 10, ease: "linear" } }
  },
  bow: {
    animate: { rotateX: [0, 45, 0], transition: { repeat: Infinity, duration: 1.5 } }
  },
  mechanical: {
    animate: { rotate: [0, 90, 180, 270, 360], transition: { repeat: Infinity, duration: 2, ease: "steps(4)" } }
  },
  slither: {
    animate: { x: [-20, 20, -20], y: [0, 10, 0], transition: { repeat: Infinity, duration: 2 } }
  },
  drive: {
    animate: { x: [-100, 100], transition: { repeat: Infinity, duration: 3, ease: "linear" } }
  },
  open: {
    animate: { scaleY: [0.1, 1, 0.1], originY: 1, transition: { repeat: Infinity, duration: 2 } }
  },
  explode: {
    animate: { scale: [1, 1.5], opacity: [1, 0], transition: { repeat: Infinity, duration: 1 } }
  },
  roll: {
    animate: { x: [-50, 50], rotate: [-360, 360], transition: { repeat: Infinity, duration: 3 } }
  },
  skeleton: {
    animate: { opacity: [1, 0.5, 1], transition: { repeat: Infinity, duration: 0.5 } }
  },
  "yo-yo": {
    animate: { y: [0, 100, 0], transition: { repeat: Infinity, duration: 1 } }
  },
  zip: {
    animate: { scaleX: [1, 0, 1], originX: 0, transition: { repeat: Infinity, duration: 1.5 } }
  }
};

export const AnimatedCharacter: React.FC<AnimatedCharacterProps> = ({ emoji, animation }) => {
  const selectedVariant = variants[animation as keyof typeof variants] || variants.bounce;

  return (
    <motion.div
      className="text-9xl cursor-pointer select-none"
      initial={{ scale: 0 }}
      animate="animate"
      variants={selectedVariant}
      whileHover={{ scale: 1.5 }}
      whileTap={{ scale: 0.8 }}
    >
      {emoji}
    </motion.div>
  );
};
