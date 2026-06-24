import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { initDb } from './config/database';
import { seedDatabase } from './seeds';
import authRoutes from './routes/authRoutes';
import scheduleRoutes from './routes/scheduleRoutes';
import studentRoutes from './routes/studentRoutes';
import { seedTestData } from './seeds/testData';
import groupRoutes from './routes/groupRoutes';
import teacherRoutes from './routes/teacherRoutes';
import teacherJournalRoutes from './routes/teacherJournalRoutes';
import topicRoutes from './routes/topicRoutes';
import labRoutes from './routes/labRoutes';


// ...

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

// Инициализация БД
initDb();
seedDatabase();
seedTestData();
// Роуты
app.use('/api/auth', authRoutes);
app.use('/api/schedule', scheduleRoutes);
app.use('/api/student', studentRoutes);
app.use('/api/groups', groupRoutes);
app.use('/api/teacher', teacherRoutes);
app.use('/api/teacher/journal', teacherJournalRoutes);
app.use('/api/topics', topicRoutes);
app.use('/api/labs', labRoutes);

app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', message: 'Server is running!' });
});

app.listen(PORT, () => {
  console.log(`🚀 Server on http://localhost:${PORT}`);
});