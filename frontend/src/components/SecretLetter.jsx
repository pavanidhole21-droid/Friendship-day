import React, { useState } from 'react';
import { motion } from 'framer-motion';

export default function SecretLetter({ onOpen, names }) {
  const [isOpen, setIsOpen] = useState(false);

  const handleOpen = () => {
    if (!isOpen) {
      setIsOpen(true);
      onOpen();
    }
  };

  return (
    <div className="flex flex-col items-center justify-center p-4 min-h-[400px]">
      {!isOpen ? (
        <motion.div
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={handleOpen}
          className="cursor-pointer flex flex-col items-center"
        >
          <div className="bg-white/70 backdrop-blur-sm p-8 rounded-lg shadow-lg border-2 border-pink-300 w-64 h-48 flex items-center justify-center relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-pink-100 to-purple-100 opacity-50"></div>
            <span className="text-6xl z-10">✉️</span>
            <div className="absolute bottom-4 z-10 text-pink-600 font-bold tracking-widest">TAP TO OPEN</div>
          </div>
        </motion.div>
      ) : (
        <motion.div
          initial={{ opacity: 0, y: 50, scale: 0.8 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.8, type: 'spring' }}
          className="bg-white rounded-md shadow-2xl p-8 max-w-lg relative"
          style={{ backgroundImage: 'url("https://www.transparenttextures.com/patterns/cream-paper.png")' }}
        >
          <div className="absolute top-0 right-0 p-4 opacity-30 text-5xl">🌸</div>
          <h2 className="text-2xl font-dancing font-bold text-pink-700 mb-4">Dear {names.friendName},</h2>
          
          <div className="text-gray-800 font-poppins leading-relaxed space-y-4">
            <p>Happy Friendship Day, Bestie! 💖</p>
            <p>
              Thank you for always being by my side through every smile, every tear, and every crazy moment. Life is so much brighter because you're in it. No matter where life takes us, you'll always have a special place in my heart. Wishing you endless happiness, success, and beautiful memories. Here's to many more adventures, laughter, and unforgettable moments together.
            </p>
          </div>
          
          <div className="mt-8 text-right font-dancing text-xl text-purple-700">
            <p>Love you always! Happy Friendship Day! 🌸🤍</p>
            <p className="font-bold">{names.userName}</p>
          </div>
        </motion.div>
      )}
    </div>
  );
}
