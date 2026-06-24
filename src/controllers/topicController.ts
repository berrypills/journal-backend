import { Request, Response } from 'express';
import { db } from '../config/database';

export const getTopicsBySubject = (req: Request, res: Response) => {
  const subjectId = req.params.subjectId;

  db.all(
    `
    SELECT id, title, type, deadline, description
    FROM topics
    WHERE subject_id = ?
    ORDER BY deadline
    `,
    [subjectId],
    (err, rows) => {
      if (err) {
        return res.status(500).json({ error: err.message });
      }
      res.json(rows);
    }
  );
};

export const createTopic = (req: Request, res: Response) => {
  const { subjectId, title, type, deadline, description } = req.body;

  db.run(
    `
    INSERT INTO topics (subject_id, title, type, deadline, description)
    VALUES (?, ?, ?, ?, ?)
    `,
    [subjectId, title, type, deadline, description],
    function (err) {
      if (err) {
        return res.status(500).json({ error: err.message });
      }
      res.status(201).json({
        id: this.lastID,
        subjectId,
        title,
        type,
        deadline,
        description
      });
    }
  );
};