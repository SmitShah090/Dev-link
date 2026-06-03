const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

// Route files
const userRoutes = require('./routes/userRoute');
const postRoutes = require('./routes/postRoute');

// App setup
const app = express();

// Middleware
app.use(express.json());

// Debug Logger
app.use((req, res, next) => {
  console.log("🧾 Incoming Request:", req.method, req.path);
  next();
});

// Routes
app.get('/', (req, res) => {
  res.json('API is running...');
});

app.use('/api/users', userRoutes);
app.use('/api/posts', postRoutes);

// MongoDB + Server start
const PORT = process.env.PORT || 5000;

mongoose.connect(process.env.MONGO_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true
})
  .then(() => {
    console.log('✅ MongoDB connected');
    app.listen(PORT, () => {
      console.log(`✅ Server running on port ${PORT}`);
    });
  })
  .catch((err) => {
    console.error('❌ MongoDB connection failed:', err.message);
  });