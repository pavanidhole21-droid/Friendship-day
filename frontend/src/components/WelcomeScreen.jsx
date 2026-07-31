import React from 'react';
import { motion } from 'framer-motion';

export default function WelcomeScreen({ onStart }) {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-4 text-center">
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1 }}
        className="glass rounded-3xl p-8 max-w-lg w-full flex flex-col items-center"
      >
        <motion.h1 
          className="text-5xl md:text-6xl font-dancing text-pink-500 mb-6 drop-shadow-md"
          initial={{ y: -20 }}
          animate={{ y: 0 }}
          transition={{ duration: 0.8, delay: 0.5, type: 'spring' }}
        >
          Happy Friendship Day!
        </motion.h1>
        
        <motion.p 
          className="text-lg md:text-xl text-gray-700 mb-8 font-medium"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1 }}
        >
          A special digital experience to celebrate the bond we share. 
          Are you ready to dive into our memories?
        </motion.p>
        
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={onStart}
          className="bg-gradient-to-r from-pink-400 to-purple-400 text-white px-8 py-3 rounded-full text-xl font-semibold shadow-lg hover:shadow-xl transition-all"
        >
          Start Journey ✨
        </motion.button>
      </motion.div>
      
      {/* Floating Elements Background could go here */}
    </div>
  );
}
