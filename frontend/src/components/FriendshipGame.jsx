import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import confetti from 'canvas-confetti';

const ICONS = ['🍕', '📸', '🚀', '💖', '🎉', '🌟'];

export default function FriendshipGame() {
  const [cards, setCards] = useState([]);
  const [flippedIndices, setFlippedIndices] = useState([]);
  const [matchedPairs, setMatchedPairs] = useState([]);
  const [moves, setMoves] = useState(0);
  const [gameOver, setGameOver] = useState(false);

  const initializeGame = () => {
    const shuffledCards = [...ICONS, ...ICONS]
      .sort(() => Math.random() - 0.5)
      .map((icon, index) => ({ id: index, icon }));
    
    setCards(shuffledCards);
    setFlippedIndices([]);
    setMatchedPairs([]);
    setMoves(0);
    setGameOver(false);
  };

  useEffect(() => {
    initializeGame();
  }, []);

  const handleCardClick = (index) => {
    if (
      flippedIndices.length === 2 || 
      flippedIndices.includes(index) || 
      matchedPairs.includes(cards[index].icon)
    ) {
      return;
    }

    const newFlipped = [...flippedIndices, index];
    setFlippedIndices(newFlipped);

    if (newFlipped.length === 2) {
      setMoves((m) => m + 1);
      const firstIcon = cards[newFlipped[0]].icon;
      const secondIcon = cards[newFlipped[1]].icon;

      if (firstIcon === secondIcon) {
        setMatchedPairs((prev) => {
          const newMatched = [...prev, firstIcon];
          if (newMatched.length === ICONS.length) {
            setTimeout(() => {
              setGameOver(true);
              confetti({ particleCount: 150, spread: 80, origin: { y: 0.5 } });
            }, 500);
          }
          return newMatched;
        });
        setFlippedIndices([]);
      } else {
        setTimeout(() => setFlippedIndices([]), 1000);
      }
    }
  };

  return (
    <div className="flex flex-col items-center">
      <div className="flex justify-between w-full max-w-md px-4 mb-6 text-gray-700 font-bold text-lg">
        <span>Moves: {moves}</span>
        <span>Matches: {matchedPairs.length} / {ICONS.length}</span>
      </div>

      <div className="grid grid-cols-3 gap-4 md:grid-cols-4 max-w-md w-full">
        {cards.map((card, index) => {
          const isFlipped = flippedIndices.includes(index) || matchedPairs.includes(card.icon);
          return (
            <motion.div
              key={card.id}
              onClick={() => handleCardClick(index)}
              className="relative w-24 h-24 sm:w-28 sm:h-28 cursor-pointer perspective-1000"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <motion.div
                className="w-full h-full relative preserve-3d"
                initial={false}
                animate={{ rotateY: isFlipped ? 180 : 0 }}
                transition={{ duration: 0.6, type: 'spring', stiffness: 200, damping: 20 }}
                style={{ transformStyle: 'preserve-3d' }}
              >
                {/* Front (Hidden state) */}
                <div 
                  className="absolute w-full h-full backface-hidden glass flex items-center justify-center rounded-xl bg-gradient-to-br from-pink-300 to-purple-300"
                  style={{ backfaceVisibility: 'hidden' }}
                >
                  <span className="text-3xl opacity-50">✨</span>
                </div>
                
                {/* Back (Revealed state) */}
                <div 
                  className="absolute w-full h-full backface-hidden glass flex items-center justify-center rounded-xl bg-white"
                  style={{ backfaceVisibility: 'hidden', transform: 'rotateY(180deg)' }}
                >
                  <span className="text-4xl">{card.icon}</span>
                </div>
              </motion.div>
            </motion.div>
          );
        })}
      </div>

      {gameOver && (
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-10 text-center"
        >
          <h3 className="text-2xl font-dancing text-pink-600 font-bold mb-4">
            You know each other so well!
          </h3>
          <button 
            onClick={initializeGame}
            className="px-6 py-2 bg-gradient-to-r from-pink-400 to-purple-400 text-white rounded-full font-bold shadow-lg hover:shadow-xl transition-all"
          >
            Play Again 🎮
          </button>
        </motion.div>
      )}
    </div>
  );
}
