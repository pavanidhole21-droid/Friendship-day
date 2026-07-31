import React, { useState } from 'react';
import { motion } from 'framer-motion';
import FriendshipMeter from './FriendshipMeter';
import MemoryTimeline from './MemoryTimeline';
import SecretLetter from './SecretLetter';
import FriendshipGame from './FriendshipGame';
import FriendshipCertificate from './FriendshipCertificate';
import ThankYou from './ThankYou';
import { Heart } from 'lucide-react';
import confetti from 'canvas-confetti';

export default function Dashboard({ names }) {
  const [activeTab, setActiveTab] = useState('meter');

  const triggerConfetti = () => {
    confetti({
      particleCount: 100,
      spread: 70,
      origin: { y: 0.6 },
      colors: ['#ffc0cb', '#e9d5ff', '#bae6fd']
    });
  };

  return (
    <div className="min-h-screen py-10 px-4 md:px-10">
      <motion.div 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-10"
      >
        <h2 className="text-3xl md:text-4xl font-pacifico text-pink-600">
          Hello {names.userName} <Heart className="inline text-red-500 fill-current" />
        </h2>
        <p className="text-xl text-gray-700 mt-2 font-medium">
          Let's celebrate your friendship with <span className="font-bold text-purple-600">{names.friendName}</span>
        </p>
      </motion.div>

      <div className="flex justify-center space-x-4 mb-8 flex-wrap gap-y-4">
        {['meter', 'memories', 'game', 'letter', 'certificate', 'thank you'].map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-6 py-2 rounded-full font-bold capitalize transition-all ${
              activeTab === tab 
                ? 'bg-pink-500 text-white shadow-md' 
                : 'bg-white/50 text-gray-600 hover:bg-white/80'
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      <motion.div 
        key={activeTab}
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.4 }}
        className="max-w-4xl mx-auto"
      >
        {activeTab === 'meter' && <FriendshipMeter names={names} />}
        {activeTab === 'memories' && <MemoryTimeline />}
        {activeTab === 'game' && <FriendshipGame />}
        {activeTab === 'letter' && <SecretLetter onOpen={triggerConfetti} names={names} />}
        {activeTab === 'certificate' && <FriendshipCertificate names={names} />}
        {activeTab === 'thank you' && <ThankYou names={names} />}
      </motion.div>
    </div>
  );
}
