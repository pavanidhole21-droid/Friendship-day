import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

export default function FriendshipMeter({ names }) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchMeter = async () => {
      try {
        const response = await fetch('http://localhost:5000/api/friendship/meter', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ name1: names.userName, name2: names.friendName })
        });
        if (response.ok) {
          const result = await response.json();
          setData(result);
        } else {
          setData({ percentage: 99, message: "Best Friends Forever ❤️" }); // Fallback
        }
      } catch (error) {
        setData({ percentage: 99, message: "Best Friends Forever ❤️" }); // Fallback if backend is down
      } finally {
        setLoading(false);
      }
    };
    fetchMeter();
  }, [names]);

  if (loading) {
    return <div className="text-center py-10">Calculating your bond... ⏳</div>;
  }

  return (
    <div className="glass rounded-3xl p-10 flex flex-col items-center">
      <h3 className="text-2xl font-bold text-gray-700 mb-6">Friendship Level</h3>
      
      <div className="relative w-48 h-48 flex items-center justify-center">
        <svg className="w-full h-full transform -rotate-90">
          <circle 
            cx="96" cy="96" r="88" 
            className="stroke-current text-pink-100" 
            strokeWidth="12" fill="transparent" 
          />
          <motion.circle 
            cx="96" cy="96" r="88" 
            className="stroke-current text-pink-500" 
            strokeWidth="12" fill="transparent"
            strokeDasharray={2 * Math.PI * 88}
            initial={{ strokeDashoffset: 2 * Math.PI * 88 }}
            animate={{ strokeDashoffset: (2 * Math.PI * 88) * (1 - data.percentage / 100) }}
            transition={{ duration: 2, ease: "easeOut" }}
            strokeLinecap="round"
          />
        </svg>
        <div className="absolute flex flex-col items-center justify-center">
          <span className="text-4xl font-bold text-pink-600">{data.percentage}%</span>
          <span className="text-sm text-pink-400">❤️</span>
        </div>
      </div>

      <motion.div 
        className="mt-8 text-xl font-dancing text-purple-700 bg-purple-100 px-6 py-2 rounded-full"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 2 }}
      >
        {data.message}
      </motion.div>
    </div>
  );
}
