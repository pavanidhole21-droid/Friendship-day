import React from 'react';
import { motion } from 'framer-motion';

export default function ThankYou({ names }) {
  return (
    <div className="flex flex-col items-center justify-center min-h-[400px] p-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.8, y: 30 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.8, type: 'spring' }}
        className="glass rounded-3xl p-10 max-w-lg w-full text-center relative overflow-hidden"
      >
        <div className="absolute -top-10 -left-10 text-6xl opacity-20">💖</div>
        <div className="absolute -bottom-10 -right-10 text-6xl opacity-20">✨</div>

        <motion.h2 
          className="text-4xl md:text-5xl font-dancing font-bold text-pink-600 mb-6"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          Thank you bestie! 💖
        </motion.h2>

        <motion.p 
          className="text-lg text-gray-700 font-poppins mb-6 leading-relaxed"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
        >
          I hope you enjoyed this little digital surprise. It was made just for you, {names.friendName}, because you mean the world to me.
        </motion.p>
        
        <motion.p
          className="text-md text-pink-500 font-semibold"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
        >
          Here's to a lifetime of friendship! 🥂
        </motion.p>
      </motion.div>
    </div>
  );
}
