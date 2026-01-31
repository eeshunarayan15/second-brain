import express from 'express';
import mongoose from 'mongoose'
import dotenv from 'dotenv'
import jwt from 'jsonwebtoken';
import { UserModel } from './model/userSchema';
import bcrypt from 'bcrypt';
import cors from 'cors';
const app = express();
app.use(express.json());
import { ContentModel } from './model/contentSchema';
dotenv.config();
console.log(process.env.JWT_SECRET);


app.use(cors()); 


import { authMiddleware } from './middleware/authMiddleware';
import authRoutes from './routes/authRoutes';
import contentRoutes from './routes/contentRoutes';
import shareRoutes from './routes/shareRoutes'

app.use('/api/v1', authRoutes);
app.use('/api/v1', contentRoutes);
app.use('/api/v1', shareRoutes);

// Connect to MongoDB
mongoose.connect(process.env.MONGO_URI!)
  .then(() => console.log('Connected to MongoDB'))
  .catch((error) => console.error('MongoDB connection error:', error));
console.log("Mongo URI:", process.env.MONGO_URI);






// app.post('api/v1/brain/share',async (req, res) => {

// })

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});