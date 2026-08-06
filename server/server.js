import 'dotenv/config'; 



import express from 'express';
import cors from 'cors';
import analyzeRoute from './routes/analyze.js';
import statsRoute from './routes/stats.js';
import mongoose from 'mongoose';


const app = express();

const allowedOrigins = [
  'http://localhost:5173',
  process.env.FRONTEND_URL,   // set this on Render after Vercel deploy
].filter(Boolean);

app.use(cors({
  origin: (origin, callback) => {
    // allow requests with no origin (curl, Postman, mobile apps)
    if (!origin || allowedOrigins.includes(origin)) return callback(null, true);
    callback(new Error('Not allowed by CORS'));
  },
  credentials: true,
}));
app.use(express.json());



app.get('/', (req, res) => {
     res.send('Resume Analyzer API running');
});

// routes
app.use('/api', analyzeRoute);
app.use('/api', statsRoute);




mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('MongoDB connected'))
  .catch((err) => console.error('MongoDB error:', err));


const PORT= process.env.PORT || 8000
app.listen(PORT, ()=>{
     console.log(`server running on port: ${PORT}`)
})