import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { initDb } from './config/database';
import { seedDatabase } from './seeds';
import authRoutes from './routes/authRoutes';
import scheduleRoutes from './routes/scheduleRoutes';
import studentRoutes from './routes/studentRoutes';

// ...


dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

app.use('/api/student', studentRoutes);
app.use(cors());
app.use(express.json());

// Инициализация БД
initDb();
seedDatabase();

// Роуты
app.use('/api/auth', authRoutes);
app.use('/api/schedule', scheduleRoutes);

app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', message: 'Server is running!' });
});

app.listen(PORT, () => {
  console.log(`🚀 Server on http://localhost:${PORT}`);
});