import { Request, Response } from 'express';
import { db } from '../config/database';

export const getTeacherJournal = (req: Request, res: Response) => {
  const subjectId = req.params.subjectId;
  const groupId = req.params.groupId;

  console.log('🔍 subjectId:', subjectId, 'groupId:', groupId);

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
        console.error('❌ Ошибка дат:', err);
        return res.status(500).json({ error: err.message });
      }

      console.log('📅 Даты:', dates);

      db.all(
        `
        SELECT u.id, u.name
        FROM users u
        JOIN students s ON s.user_id = u.id
        WHERE s.group_id = ?
        `,
        [groupId],
        (err, students: any[]) => {
          if (err) {
            console.error('❌ Ошибка студентов:', err);
            return res.status(500).json({ error: err.message });
          }

          console.log('👨‍🎓 Студенты:', students);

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
              [student.id, subjectId, groupId],
              (err, grades: any[]) => {
                if (err) {
                  console.error('❌ Ошибка оценок:', err);
                  return res.status(500).json({ error: err.message });
                }

                console.log(`📊 Оценки для ${student.name}:`, grades);

                const cells = dates.map((date) => {
                  const found = grades.find(g => g.date === date.date);
                  return found ? found.grade : null;
                });

                rows.push({
                  student: student.name,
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