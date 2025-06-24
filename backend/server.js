import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import connectDB from './config/db.js';
import authRoutes from './routes/auth.js';
import helmet from "helmet";
import cookieParser from "cookie-parser";
import contestRoutes from './routes/contest.js';
import submitSolution from './routes/submitSolution.js';
import getAccess from './routes/getAccess.js';

// Load environment variables from .env file
dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;


// Connect to MongoDB
connectDB();

app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(cookieParser());
app.use(cors({
  origin:"http://localhost:5173",
  credentials:true
}));
app.use(helmet());


// Routes
app.get('/', (req, res) => {
    res.json({ message: 'Welcome to the backend server!' });
});

app.use('/api/auth', authRoutes);
app.use('/api/contests', contestRoutes);
app.use('/api/submit', submitSolution);
app.use('/api/access', getAccess);

// Start server
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});