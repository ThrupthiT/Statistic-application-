// //const express = require('express');
// const dotenv = require('dotenv');
//const cors = require('cors');
// const connectDB = require('./db');
// const path = require('path');

// dotenv.config();

// const app = express();
//app.use(cors());
// app.use(express.json());

// // Connect DB
// connectDB();

// // Serve static video assets (so /assets/episode1.mpd works in browser)
// app.use('/assets', express.static(path.join(__dirname, 'shakaplayer/assets')));

// // Routes
// app.use('/api/auth', require('./routes/authRoutes'));
// app.use('/api/videos', require('./routes/videoRoutes'));
// app.use('/api/stats', require('./routes/statsRoutes'));
// // Serve frontend static files
// app.use(express.static(path.join(__dirname, 'shakaplayer')));

// const PORT = process.env.PORT || 5000;
// // Test route
// app.get("/api/ping", (req, res) => {
//   res.json({ message: "✅ Backend is connected!" });
// });
// app.post("/api/register",(req, res) => {
//   console.log(req);
//   res.json({ message: "✅ register api" });
// });
// app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
// const express = require('express');
// const app = express();
// const cors = require('cors');
// app.use(cors());
// // Middleware to parse JSON body
// app.use(express.json());
// // Example POST route
// app.post('/api/data', (req, res) => {
//   // req.body contains the POSTed JSON data
//   const receivedData = req.body;
//   console.log("Data received:", receivedData);
//   // Send a response
//   res.json({ message: "Data received successfully", data: receivedData });
// });
// // Start server
// const PORT = 3000;
// app.listen(PORT, () => {
//   console.log(`Server running on port ${PORT}`);
// });

// server.js
const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const connectDB = require('./db');

// Routes
const authRoutes = require('./routes/authRoutes');
const statsRoutes = require('./routes/statsRoutes');
const videoRoutes = require('./routes/videoRoutes');

dotenv.config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Connect to MongoDB
connectDB();

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/stats', statsRoutes);
app.use('/api/videos', videoRoutes);

// Default route
app.get('/', (req, res) => {
  res.send('✅ Backend API is running...');
});
const path = require("path");

// serve static video assets
app.use("/assets", express.static(path.join(__dirname, "assets")));


// Start server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});

