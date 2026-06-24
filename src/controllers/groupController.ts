import { Request, Response } from 'express';
import { db } from '../config/database';

export const getGroupStudents = (req: Request, res: Response) => {
  const groupId = req.params.groupId;

  db.all(
    `
    SELECT u.id, u.name
    FROM students s
    JOIN users u ON u.id = s.user_id
    WHERE s.group_id = ?
    `,
    [groupId],
    (err, rows) => {
      if (err) {
        return res.status(500).json({ error: err.message });
      }
      res.json(rows);
    }
  );
};