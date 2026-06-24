import { Request, Response } from 'express';
import { db } from '../config/database';

export const getStudentSubjects = (req: Request, res: Response) => {
  const userId = req.params.userId;

  if (!userId) {
    return res.status(400).json({ error: 'userId is required' });
  }

  db.all(
    `
    SELECT DISTINCT sub.id, sub.name
    FROM subjects sub
    JOIN schedule s ON s.subject_id = sub.id
    JOIN students st ON st.group_id = s.group_id
    WHERE st.user_id = ?
    `,
    [userId],
    (err, rows) => {
      if (err) {
        console.error(err);
        return res.status(500).json({ error: 'Database error' });
      }

      res.json(rows);
    }
  );
};