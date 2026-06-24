import { db } from '../config/database';

export const seedTestData = () => {
  db.serialize(() => {
    // Проверяем, есть ли уже оценки
    db.get(`SELECT COUNT(*) as count FROM grades`, (err, row: any) => {
      if (err) {
        console.error('❌ Ошибка проверки:', err);
        return;
      }

      if (row.count > 0) {
        console.log('✅ Тестовые данные уже есть');
        return;
      }

      console.log('📦 Добавляем тестовые данные...');

      // 1. Оценки (журнал)
      const grades = [
        { student_id: 1, subject_id: 1, date: '2026-06-20', grade: 8, type: 'practice' },
        { student_id: 1, subject_id: 1, date: '2026-06-21', grade: 9, type: 'lab' },
        { student_id: 1, subject_id: 1, date: '2026-06-22', grade: 7, type: 'practice' },
        { student_id: 1, subject_id: 1, date: '2026-06-23', grade: 10, type: 'control' }
      ];

      grades.forEach(g => {
        db.run(
          `INSERT INTO grades (student_id, subject_id, date, grade, type) VALUES (?, ?, ?, ?, ?)`,
          [g.student_id, g.subject_id, g.date, g.grade, g.type]
        );
      });

      // 2. Посещаемость
      const attendance = [
        { student_id: 1, schedule_id: 1, date: '2026-06-20', status: 'present' },
        { student_id: 1, schedule_id: 1, date: '2026-06-21', status: 'late' },
        { student_id: 1, schedule_id: 1, date: '2026-06-22', status: 'present' },
        { student_id: 1, schedule_id: 1, date: '2026-06-23', status: 'absent' }
      ];

      attendance.forEach(a => {
        db.run(
          `INSERT INTO attendance (student_id, schedule_id, date, status) VALUES (?, ?, ?, ?)`,
          [a.student_id, a.schedule_id, a.date, a.status]
        );
      });

      // 3. Лабораторные работы
      const labs = [
        { subject_id: 1, title: 'Лабораторная работа №1', description: 'Решение систем линейных уравнений', deadline: '2026-07-01', max_score: 10 },
        { subject_id: 1, title: 'Лабораторная работа №2', description: 'Интегрирование функций', deadline: '2026-07-15', max_score: 10 },
        { subject_id: 1, title: 'Лабораторная работа №3', description: 'Дифференциальные уравнения', deadline: '2026-07-30', max_score: 10 }
      ];

      labs.forEach(l => {
        db.run(
          `INSERT INTO labs (subject_id, title, description, deadline, max_score) VALUES (?, ?, ?, ?, ?)`,
          [l.subject_id, l.title, l.description, l.deadline, l.max_score]
        );
      });

      // 4. Сдачи лабораторных
      const submissions = [
        { lab_id: 1, student_id: 1, file_path: '/uploads/lab1.pdf', status: 'checked', score: 9, comment: 'Отличная работа!' },
        { lab_id: 2, student_id: 1, file_path: '/uploads/lab2.pdf', status: 'pending', score: null, comment: null }
      ];

      submissions.forEach(s => {
        db.run(
          `INSERT INTO submissions (lab_id, student_id, file_path, status, score, comment) VALUES (?, ?, ?, ?, ?, ?)`,
          [s.lab_id, s.student_id, s.file_path, s.status, s.score, s.comment]
        );
      });

      console.log('✅ Тестовые данные добавлены!');
    });
  });
};