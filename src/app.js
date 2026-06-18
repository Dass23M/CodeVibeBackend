const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');

const leadRoutes = require('./routes/leadRoutes');
const quoteRoutes = require('./routes/quoteRoutes');
const projectRoutes = require('./routes/projectRoutes');
const testimonialRoutes = require('./routes/testimonialRoutes');
const blogRoutes = require('./routes/blogRoutes');
const subscriberRoutes = require('./routes/subscriberRoutes');
const errorHandler = require('./middleware/errorHandler');

const app = express();

app.use(helmet());
app.use(cors({ origin: process.env.CLIENT_URL, credentials: true }));
app.use(express.json());
app.use(morgan(process.env.NODE_ENV === 'development' ? 'dev' : 'combined'));

app.get('/api/health', (req, res) => {
  res.status(200).json({ success: true, message: 'Code Vibe API is running' });
});

app.use('/api/leads', leadRoutes);
app.use('/api/quote', quoteRoutes);
app.use('/api/projects', projectRoutes);
app.use('/api/testimonials', testimonialRoutes);
app.use('/api/blog', blogRoutes);
app.use('/api/subscribe', subscriberRoutes);

app.use((req, res) => {
  res.status(404).json({ success: false, message: 'Route not found' });
});

app.use(errorHandler);

app.use(cors({
  origin: [
    "http://localhost:3000",
    "https://code-vibe-frontend.vercel.app"
  ],
  credentials: true
}));

module.exports = app;
