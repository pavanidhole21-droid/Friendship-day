const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// Routes
const friendshipRoutes = require('./routes/friendship');
app.use('/api/friendship', friendshipRoutes);

app.get('/', (req, res) => {
  res.send('CodeConnect Backend is running!');
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
