import express from 'express';
import authRoutes from './routes/auth';
import tasksRoutes from './routes/tasks';
import adminRoutes from './routes/admin';
import { connectDb } from './db/connection';

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

app.use('/auth', authRoutes);
app.use('/tasks', tasksRoutes);
app.use('/admin', adminRoutes);

app.get('/health', (req, res) => {
  res.send('OK');
});

const startServer = async () => {
  await connectDb();
  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
};

startServer();
