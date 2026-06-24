import { Request, Response } from 'express';
import { db } from '../config/database';

export const getStudentSchedule = (req: Request, res: Response) => {
  const studentId = req.params.id;

  db.all(
    `
    SELECT s.id, s.day_of_week, s.time, sub.name as subject
    FROM schedule s
    JOIN students st ON st.group_id = s.group_id
    JOIN subjects sub ON sub.id = s.subject_id
    WHERE st.user_id = ?
    `,
    [studentId],
    (err, rows) => {
      if (err) return res.status(500).json({ error: err.message });
      res.json(rows);
    }
  );
};

export const getTeacherSchedule = (req: Request, res: Response) => {
  const teacherId = req.params.id;

  db.all(
    `
    SELECT s.id, s.day_of_week, s.time, sub.name as subject, g.name as group_name
    FROM schedule s
    JOIN subjects sub ON sub.id = s.subject_id
    JOIN groups g ON g.id = s.group_id
    WHERE sub.teacher_id = ?
    `,
    [teacherId],
    (err, rows) => {
      if (err) return res.status(500).json({ error: err.message });
      res.json(rows);
    }
  );
};