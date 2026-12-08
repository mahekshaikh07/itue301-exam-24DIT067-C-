require('dotenv').config();
const express = require('express');
const cors = require('cors');
const connectDB = require('./config/db');
const requestLogger = require('./middleware/requestLogger');
const notFound = require('./middleware/notFound');
const errorHandler = require('./middleware/errorHandler');
require('./listeners/notificationListener'); // Task 5: register event listeners

const app = express();
app.use(cors());
app.use(requestLogger);
app.use(express.json());

app.use('/api/v1/auth', require('./routes/authRoutes'));
app.use('/api/v1/hubs', require('./routes/hubRoutes'));
app.use('/api/v1/parcels', require('./routes/parcelRoutes'));

app.use(notFound);      // must come after all routes
app.use(errorHandler);  // must be last

const PORT = process.env.PORT || 5000;
connectDB().then(() => {
  app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
});