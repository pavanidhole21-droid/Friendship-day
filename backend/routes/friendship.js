const express = require('express');
const router = express.Router();

// Generate a random friendship percentage based on two names
router.post('/meter', (req, res) => {
  const { name1, name2 } = req.body;
  if (!name1 || !name2) {
    return res.status(400).json({ error: 'Both names are required' });
  }

  // Generate a deterministic-feeling random number based on names
  const combinedNames = (name1 + name2).toLowerCase().trim();
  let hash = 0;
  for (let i = 0; i < combinedNames.length; i++) {
    hash = combinedNames.charCodeAt(i) + ((hash << 5) - hash);
  }
  
  // Math.abs to ensure positive, then map to 70-100 for a positive experience
  const percentage = 70 + (Math.abs(hash) % 31);
  
  const messages = [
    "Best Friends Forever 👯",
    "Partners in Crime 🕵️",
    "Unbreakable Bond 🔗",
    "Two Peas in a Pod 🌱",
    "Soul Sisters / Brothers ✨"
  ];
  const message = messages[Math.abs(hash) % messages.length];

  res.json({ percentage, message });
});

// Mock memory data
const memories = [
  { id: 1, title: 'First Meeting', description: 'The day our crazy journey started!', date: 'August 2023', emoji: '🤝' },
  { id: 2, title: 'First Selfie', description: 'When we realized we look great together.', date: 'September 2023', emoji: '📸' },
  { id: 3, title: 'College Days', description: 'Surviving lectures and assignments.', date: 'October 2023', emoji: '🎓' },
  { id: 4, title: 'Funny Moments', description: 'Laughing until our stomachs hurt.', date: 'December 2023', emoji: '😂' },
  { id: 5, title: 'Future Goals', description: 'Taking over the world, one step at a time.', date: 'Forever', emoji: '🚀' }
];

router.get('/memories', (req, res) => {
  res.json(memories);
});

// Evaluate quiz answers
router.post('/quiz', (req, res) => {
  const { answers } = req.body;
  // Mock simple grading - in reality you might match against predefined answers
  // Here we just give a fun score based on completion
  const score = Math.floor(Math.random() * 20) + 80; // 80-100 score
  res.json({
    score,
    message: score > 90 ? "You know each other perfectly!" : "Great friends with things to learn!"
  });
});

module.exports = router;
