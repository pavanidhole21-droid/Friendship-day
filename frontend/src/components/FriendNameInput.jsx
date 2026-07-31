import React, { useState } from 'react';
import { motion } from 'framer-motion';

export default function FriendNameInput({ onSubmit }) {
  const [friendName, setFriendName] = useState('');
  const userName = 'Pavani';

  const handleSubmit = (e) => {
    e.preventDefault();
    if (friendName.trim()) {
      onSubmit(userName, friendName);
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-4">
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass rounded-3xl p-8 max-w-md w-full"
      >
        <h2 className="text-3xl font-pacifico text-purple-600 mb-6 text-center">Let's Personalize</h2>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-gray-700 font-semibold mb-2">Your Name</label>
            <input
              type="text"
              value={friendName}
              onChange={(e) => setFriendName(e.target.value)}
              className="w-full px-4 py-3 rounded-xl border border-pink-200 focus:outline-none focus:ring-2 focus:ring-pink-400 bg-white/50"
              placeholder="e.g., Priya"
              required
            />
          </div>
          <button
            type="submit"
            className="w-full bg-gradient-to-r from-purple-400 to-pink-500 text-white py-3 rounded-xl font-bold text-lg hover:shadow-lg transition-all"
          >
            Continue 🚀
          </button>
        </form>
      </motion.div>
    </div>
  );
}
