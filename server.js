require('dotenv').config();
const express = require('express');
const morgan = require('morgan');
const cors = require('cors');
const connectDB = require('./config/db');
const recipeRoutes = require('./routes/recipeRoutes');
const errorHandler = require('./middlewares/errorHandler');

const app = express();

// connect DB
connectDB(process.env.MONGO_URI);

// middlewares
app.use(express.json());
app.use(cors());
if (process.env.NODE_ENV !== 'production') app.use(morgan('dev'));

// health
app.get('/health', (req, res) => res.json({ status: 'ok', time: new Date().toISOString() }));

// routes
app.use('/api/recipes', recipeRoutes);

app.get('/', (req, res) => {
  res.send('Welcome to the Recipes API! 🍲 Use /api/recipes to interact with the API.');
});


// fallback
app.use((req, res, next) => {
  res.status(404);
  next(new Error('Not Found'));
});

// error handler
app.use(errorHandler);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
