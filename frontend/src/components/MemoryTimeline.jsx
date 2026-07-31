import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

export default function MemoryTimeline() {
  const [memories, setMemories] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchMemories = async () => {
      try {
        const res = await fetch('http://localhost:5000/api/friendship/memories');
        if (res.ok) {
          const data = await res.json();
          setMemories(data);
        }
      } catch (err) {
        // Fallback memories if backend is down
        setMemories([
          { id: 1, title: 'First Meeting', description: 'The day our crazy journey started!', date: 'August 2023', emoji: '🤝' },
          { id: 2, title: 'Funny Moments', description: 'Laughing until our stomachs hurt.', date: 'December 2023', emoji: '😂' }
        ]);
      } finally {
        setLoading(false);
      }
    };
    fetchMemories();
  }, []);

  if (loading) {
    return <div className="text-center py-10">Loading Memories... ⏳</div>;
  }

  return (
    <div className="relative wrap overflow-hidden p-10 h-full">
      <div className="border-2-2 absolute border-opacity-20 border-pink-500 h-full border left-1/2"></div>
      
      {memories.map((memory, index) => {
        const isLeft = index % 2 === 0;
        return (
          <motion.div 
            key={memory.id}
            initial={{ opacity: 0, x: isLeft ? -50 : 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.6 }}
            className={`mb-8 flex justify-between items-center w-full ${isLeft ? 'flex-row-reverse' : ''}`}
          >
            <div className="order-1 w-5/12"></div>
            <div className="z-20 flex items-center order-1 bg-pink-400 shadow-xl w-10 h-10 rounded-full">
              <h1 className="mx-auto font-semibold text-lg text-white">{memory.emoji}</h1>
            </div>
            <div className="order-1 glass rounded-2xl p-6 w-5/12">
              <h3 className="mb-2 font-bold text-gray-800 text-xl">{memory.title}</h3>
              <p className="text-sm leading-snug tracking-wide text-gray-700">{memory.description}</p>
            </div>
          </motion.div>
        );
      })}
    </div>
  );
}
