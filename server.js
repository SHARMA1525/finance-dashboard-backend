const express = require('express');
const userRoutes = require('./routes/userRoutes');
const recordRoutes = require('./routes/recordRoutes');
const summaryRoutes = require('./routes/summaryRoutes');

const app = express();
const PORT = process.env.PORT || 3000;

// ============================================
// Middleware
// ============================================
app.use(express.json());

// ============================================
// Routes
// ============================================
app.use('/users', userRoutes);
app.use('/records', recordRoutes);
app.use('/summary', summaryRoutes);

// Health check
app.get('/', (req, res) => {
  res.json({
    message: 'Finance Dashboard Backend is running',
    version: '1.0.0',
    endpoints: ['/users', '/records', '/summary'],
  });
});

// ============================================
// Global Error Handler
// ============================================
app.use((err, req, res, next) => {
  console.error('Unhandled error:', err.message);
  res.status(500).json({
    error: 'Server Error',
    message: 'Something went wrong. Please try again later.',
  });
});

// ============================================
// Start Server
// ============================================
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
