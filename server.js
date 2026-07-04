import express from 'express';
import http from 'http';
import { Server } from 'socket.io';
import cors from 'cors';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';
import fs from 'fs';

// Config and DB
import connectDB from './src/config/db.js';

// Route Imports
import authRoutes from './src/routes/auth.js';
import reportRoutes from './src/routes/reports.js';
import spotRoutes from './src/routes/spots.js';
import volunteerRoutes from './src/routes/volunteers.js';

// Load Env
dotenv.config();

// Initialize DB
connectDB();

const app = express();
const server = http.createServer(app);

// Socket.IO Setup
const io = new Server(server, {
  cors: {
    origin: '*', // In production, replace with specific origins
    methods: ['GET', 'POST', 'PUT', 'DELETE'],
  },
});

// Bind io to app for access in controllers
app.set('io', io);

// Middlewares
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Resolve paths for ES Modules
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Ensure local uploads directory exists
const uploadDir = path.join(__dirname, 'uploads');
if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir, { recursive: true });
}

// Serve static uploads
app.use('/uploads', express.static(uploadDir));

// API Routes
app.use('/api/auth', authRoutes);
app.use('/api/reports', reportRoutes);
app.use('/api/spots', spotRoutes);
app.use('/api/volunteers', volunteerRoutes);

// Root Endpoint
app.get('/', (req, res) => {
  res.json({
    message: 'Welcome to the pAWW Street Dog Platform API',
    status: 'running',
    version: '1.0.0',
  });
});

// Socket.IO Connection Event
io.on('connection', (socket) => {
  console.log(`Client connected: ${socket.id}`);

  // Emergency channel join (for filtering alerts by region if needed in future)
  socket.on('joinAlerts', () => {
    socket.join('alerts');
    console.log(`Socket ${socket.id} joined alerts channel`);
  });

  socket.on('disconnect', () => {
    console.log(`Client disconnected: ${socket.id}`);
  });
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error('Unhandled Error:', err);
  res.status(500).json({
    success: false,
    message: err.message || 'An internal server error occurred',
  });
});

const PORT = process.env.PORT || 5000;
server.listen(PORT, () => {
  console.log(`Server running in development mode on port ${PORT}`);
});
