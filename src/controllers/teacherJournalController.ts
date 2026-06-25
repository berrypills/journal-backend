import { Request, Response } from 'express';
import { db } from '../config/database';

export const getTeacherJournal = (req: Request, res: Response) => {
  const subjectId = req.params.subjectId;
  const groupId = req.params.groupId;

  db.all(
    `
    SELECT DISTINCT date
    FROM journal
    WHERE subject_id = ? AND group_id = ?
    ORDER BY date
    `,
    [subjectId, groupId],
    (err, dates: any[]) => {
      if (err) {
        return res.status(500).json({ error: err.message });
      }

      db.all(
        `
        SELECT s.id as student_id, u.name
        FROM students s
        JOIN users u ON u.id = s.user_id
        WHERE s.group_id = ?
        `,
        [groupId],
        (err, students: any[]) => {
          if (err) {
            return res.status(500).json({ error: err.message });
          }

          const rows: any[] = [];
          let processed = 0;

          if (students.length === 0) {
            return res.json({ dates: dates.map(d => d.date), rows: [] });
          }

          students.forEach((student) => {
            db.all(
              `
              SELECT date, grade, attendance
              FROM journal
              WHERE student_id = ? AND subject_id = ? AND group_id = ?
              `,
              [student.student_id, subjectId, groupId],
              (err, grades: any[]) => {
                if (err) {
                  return res.status(500).json({ error: err.message });
                }

                const cells = dates.map((date) => {
                  const found = grades.find(g => g.date === date.date);
                  return found ? found.grade : null;
                });

                rows.push({
                  student: student.name,
                  studentId: student.student_id,
                  cells: cells
                });

                processed++;
                if (processed === students.length) {
                  res.json({
                    dates: dates.map(d => d.date),
                    rows: rows
                  });
                }
              }
            );
          });
        }
      );
    }
  );
};

export const updateGrade = (req: Request, res: Response) => {
  const subjectId = req.params.subjectId;
  const groupId = req.params.groupId;
  const { studentId, date, grade, attendance } = req.body;

  db.run(
    `
    UPDATE journal
    SET grade = ?, attendance = ?
    WHERE student_id = ? AND subject_id = ? AND group_id = ? AND date = ?
    `,
    [grade, attendance, studentId, subjectId, groupId, date],
    function (err) {
      if (err) {
        return res.status(500).json({ error: err.message });
      }
      res.json({ message: 'Оценка обновлена' });
    }
  );
};

export const createGrade = (req: Request, res: Response) => {
  const subjectId = req.params.subjectId;
  const groupId = req.params.groupId;
  const { studentId, date, grade, attendance } = req.body;

  db.run(
    `
    INSERT INTO journal (student_id, subject_id, group_id, date, grade, attendance)
    VALUES (?, ?, ?, ?, ?, ?)
    `,
    [studentId, subjectId, groupId, date, grade, attendance || 'present'],
    function (err) {
      if (err) {
        return res.status(500).json({ error: err.message });
      }
      res.json({ message: 'Оценка добавлена' });
    }
  );
};