import { Request, Response } from 'express';
import { db } from '../config/database';

export const getStudentJournal = (req: Request, res: Response) => {
  const userId = req.params.userId;

  if (!userId) {
    return res.status(400).json({ error: 'userId is required' });
  }

  db.all(
    `
    SELECT 
      g.date,
      g.grade,
      g.type,
      sub.name as subject,
      a.status as attendance
    FROM grades g
    JOIN subjects sub ON sub.id = g.subject_id
    LEFT JOIN attendance a ON a.student_id = g.student_id AND a.date = g.date
    WHERE g.student_id = (
      SELECT id FROM students WHERE user_id = ?
    )
    ORDER BY g.date DESC
    `,
    [userId],
    (err, rows) => {
      if (err) {
        console.error(err);
        return res.status(500).json({ error: 'Database error' });
      }

      // Группируем по предметам
      const journal: Record<string, any> = {};

      rows.forEach((row: any) => {
        if (!journal[row.subject]) {
          journal[row.subject] = {
            subject: row.subject,
            grades: [],
            attendance: []
          };
        }

        journal[row.subject].grades.push({
          date: row.date,
          grade: row.grade,
          type: row.type
        });

        if (row.attendance) {
          journal[row.subject].attendance.push({
            date: row.date,
            status: row.attendance
          });
        }
      });

      res.json(Object.values(journal));
    }
  );
};