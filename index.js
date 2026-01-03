const express = require('express');
const userRoutes = require('./routes/userRoutes');
const shopRoutes = require('./routes/shopRoutes');
const pool = require('./config/db');

const app = express();
const PORT = 5000;

// MUST BE BEFORE ROUTES
app.use(express.json());

// Routes
app.use('/api/users', userRoutes);
app.use('/api/shops', shopRoutes);

app.get('/', (req, res) => {
  res.send('Rentify backend running successfully');
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

