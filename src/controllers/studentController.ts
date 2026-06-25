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
    (err: any, rows: any) => {
      if (err) {
        console.error(err);
        return res.status(500).json({ error: 'Database error' });
      }
      res.json(rows);
    }
  );
};

export const getStudentLabs = (req: Request, res: Response) => {
  const userId = req.params.userId;

  if (!userId) {
    return res.status(400).json({ error: 'userId is required' });
  }

  db.all(
    `
    SELECT 
      l.id,
      l.title,
      l.description,
      l.deadline,
      l.max_score,
      sub.name as subject,
      s.status as submission_status,
      s.score as submission_score,
      s.comment as submission_comment,
      s.file_path
    FROM labs l
    JOIN subjects sub ON sub.id = l.subject_id
    LEFT JOIN lab_submissions s ON s.lab_id = l.id AND s.student_id = (
      SELECT id FROM students WHERE user_id = ?
    )
    WHERE l.subject_id IN (
      SELECT sub.id
      FROM subjects sub
      JOIN schedule sc ON sc.subject_id = sub.id
      JOIN students st ON st.group_id = sc.group_id
      WHERE st.user_id = ?
    )
    ORDER BY l.deadline ASC
    `,
    [userId, userId],
    (err: any, rows: any) => {
      if (err) {
        console.error(err);
        return res.status(500).json({ error: 'Database error' });
      }
      res.json(rows);
    }
  );
};

export const getStudentDashboard = (req: Request, res: Response) => {
  const userId = req.params.userId;

  if (!userId) {
    return res.status(400).json({ error: 'userId is required' });
  }

  const result: any = {
    subjects: [],
    journal: [],
    labs: [],
    schedule: []
  };

  // 1. Расписание
  db.all(
    `
    SELECT s.id, s.day_of_week, s.time, sub.name as subject
    FROM schedule s
    JOIN subjects sub ON sub.id = s.subject_id
    JOIN students st ON st.group_id = s.group_id
    WHERE st.user_id = ?
    `,
    [userId],
    (err: any, rows: any) => {
      if (!err) result.schedule = rows;

      // 2. Журнал с названием предмета
      db.all(
        `
        SELECT 
          j.date,
          j.grade,
          j.attendance,
          sub.name as subject_name
        FROM journal j
        JOIN subjects sub ON sub.id = j.subject_id
        WHERE j.student_id = (SELECT id FROM students WHERE user_id = ?)
        ORDER BY j.date DESC
        `,
        [userId],
        (err2: any, rows2: any) => {
          if (!err2) result.journal = rows2;

          // 3. Предметы
          db.all(
            `
            SELECT DISTINCT sub.id, sub.name
            FROM subjects sub
            JOIN schedule s ON s.subject_id = sub.id
            JOIN students st ON st.group_id = s.group_id
            WHERE st.user_id = ?
            `,
            [userId],
            (err3: any, rows3: any) => {
              if (!err3) result.subjects = rows3;

              // 4. Лабораторные с полями submission_status, submission_score, submission_comment
              db.all(
                `
                SELECT 
                  l.id,
                  l.title,
                  l.description,
                  l.deadline,
                  l.max_score,
                  sub.name as subject,
                  s.status as submission_status,
                  s.score as submission_score,
                  s.comment as submission_comment
                FROM labs l
                JOIN subjects sub ON sub.id = l.subject_id
                LEFT JOIN lab_submissions s ON s.lab_id = l.id AND s.student_id = (
                  SELECT id FROM students WHERE user_id = ?
                )
                WHERE l.subject_id IN (
                  SELECT sub.id
                  FROM subjects sub
                  JOIN schedule sc ON sc.subject_id = sub.id
                  JOIN students st ON st.group_id = sc.group_id
                  WHERE st.user_id = ?
                )
                ORDER BY l.deadline ASC
                `,
                [userId, userId],
                (err4: any, rows4: any) => {
                  if (!err4) result.labs = rows4;
                  res.json(result);
                }
              );
            }
          );
        }
      );
    }
  );
};