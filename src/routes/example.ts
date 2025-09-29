import express, { Router } from 'express';
import pool from '../config/database';

const router: Router = express.Router();

// Example route with database query
router.get('/test', async (req, res) => {
  try {
    const [rows] = await pool.execute('SELECT 1 as test');
    res.json(rows);
  } catch (error) {
    res.status(500).json({ error: 'Database error' });
  }
});

export default router;
