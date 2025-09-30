import express, { Express, Request, Response, NextFunction } from 'express';
import dotenv from 'dotenv';
import pool from './config/database';
import { authRouter } from './routes/auth';

dotenv.config();

const app: Express = express();
const port = process.env.PORT || 3000;

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use('/auth', authRouter);

app.get('/', (req: Request, res: Response) => {
  res.json({ message: 'Hello World' });
});

app.use((err: Error, req: Request, res: Response, next: NextFunction) => {
  console.error(err.stack);
  res.status(500).json({ message: 'Something went wrong!' });
});

app.listen(port, async () => {
  try {
    const connection = await pool.getConnection();
    connection.release();
    console.log(`Server is running at http://localhost:${port}`);
  } catch (error) {
    console.error('Database connection failed:', error);
    process.exit(1);
  }
});
