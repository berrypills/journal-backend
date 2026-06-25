import { Request, Response } from 'express';
import { db } from '../config/database';

export const getLabsBySubject = (req: Request, res: Response) => {
  const subjectId = req.params.subjectId;

  db.all(
    `
    SELECT id, title, description, deadline, max_score
    FROM labs
    WHERE subject_id = ?
    `,
    [subjectId],
    (err, labs) => {
      if (err) {
        return res.status(500).json({ error: err.message });
      }
      res.json(labs);
    }
  );
};

export const getLabSubmissions = (req: Request, res: Response) => {
  const labId = req.params.labId;

  db.all(
    `
    SELECT ls.id, ls.student_id, u.name as student_name, ls.file_url, ls.status, ls.score, ls.comment, ls.submitted_at
    FROM lab_submissions ls
    JOIN students s ON s.id = ls.student_id
    JOIN users u ON u.id = s.user_id
    WHERE ls.lab_id = ?
    `,
    [labId],
    (err, rows) => {
      if (err) {
        return res.status(500).json({ error: err.message });
      }
      res.json(rows);
    }
  );
};

export const updateSubmission = (req: Request, res: Response) => {
  const { id } = req.params;
  const { studentId, score, comment, status } = req.body;

  db.run(
    `
    UPDATE lab_submissions
    SET student_id = ?, score = ?, comment = ?, status = ?
    WHERE id = ?
    `,
    [studentId, score, comment, status, id],
    function (err) {
      if (err) {
        return res.status(500).json({ error: err.message });
      }
      res.json({ message: 'Обновлено' });
    }
  );
};