import { Request, Response } from 'express';
import { db } from '../config/database';

export const getTeacherSubjects = (req: Request, res: Response) => {
  const teacherId = req.params.id;

  db.all(
    `SELECT id, name FROM subjects WHERE teacher_id = ?`,
    [teacherId],
    (err, rows) => {
      if (err) return res.status(500).json({ error: err.message });
      res.json(rows);
    }
  );
};

export const getTeacherGroups = (req: Request, res: Response) => {
  const teacherId = req.params.id;

  db.all(
    `
    SELECT DISTINCT g.id, g.name
    FROM schedule s
    JOIN groups g ON g.id = s.group_id
    JOIN subjects sub ON sub.id = s.subject_id
    WHERE sub.teacher_id = ?
    `,
    [teacherId],
    (err, rows) => {
      if (err) return res.status(500).json({ error: err.message });
      res.json(rows);
    }
  );
};