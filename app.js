const express = require('express');
const app = express();
const dotenv = require('dotenv');
const routeModel = require('./src/route/routeModel');
dotenv.config();


// Connect to MongoDB
const connectDB = require('./src/database/index');
connectDB();

// Middleware
app.use(express.json());
app.use('/api/task', routeModel);

app.get('/', (req, res) => {
  res.status(200).json({
  "message": "Welcome to the Task Management API"
});
});




app.listen(process.env.PORT || 3000, () => {
  console.log('Server is running on port 3000');
});