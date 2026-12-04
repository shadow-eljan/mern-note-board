import express from 'express';
import cors from 'cors';
import notesRoutes from './routes/notesRoutes.js';
import { connectDB } from './utility/dbconnection.js';
import dotenv from 'dotenv';
import rateLimiter from './middleware/rateLimiter.js'
import authRouter from './routes/authRoutes.js';
import cookieParser from 'cookie-parser';

dotenv.config();
const app = express();


//middleware 
app.use(cors({
    origin: process.env.FRONTEND_URL || "http://localhost:5173",
    credentials: true
}));
app.use(express.json());

// DEBUG: Check incoming request body
app.use((req, res, next) => {
    if (req.method === 'POST' && req.path.includes('/notes')) {
        console.log("Content-Type:", req.headers['content-type']);
        console.log("Request body:", req.body);
    }
    next();
});

app.use(cookieParser());
app.use(rateLimiter);


//routes
app.use("/api/auth", authRouter);
app.use("/api/notes", notesRoutes);

connectDB().then(() => {
    app.listen(process.env.PORT, () => {
        console.log("Server active on port:", process.env.PORT)
    });
});

