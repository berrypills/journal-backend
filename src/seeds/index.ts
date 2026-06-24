import { db, initDb } from '../config/database';
import bcrypt from 'bcryptjs';

export const seedDatabase = () => {
  initDb();

  db.serialize(() => {
    // Проверяем, есть ли уже пользователи
    db.get(`SELECT COUNT(*) as count FROM users`, (err, row: any) => {
      if (err) {
        console.error('❌ Ошибка проверки БД:', err);
        return;
      }

      if (row.count > 0) {
        console.log('✅ Данные уже есть, пропускаем seed');
        return;
      }

      console.log('📦 Добавляем тестовые данные...');

      // Студент
      const studentPassword = bcrypt.hashSync('student123', 10);
      db.run(`INSERT INTO users (name, email, password, role) VALUES (?, ?, ?, ?)`,
        ['Иван Студент', 'student@mail.com', studentPassword, 'student']
      );

      // Преподаватель
      const teacherPassword = bcrypt.hashSync('teacher123', 10);
      db.run(`INSERT INTO users (name, email, password, role) VALUES (?, ?, ?, ?)`,
        ['Анна Преподаватель', 'teacher@mail.com', teacherPassword, 'teacher']
      );

      // Группа
      db.run(`INSERT INTO groups (id, name) VALUES (?, ?)`, [1, 'Группа 101']);

      // Студент → группа
      db.run(`INSERT INTO students (user_id, group_id) VALUES (?, ?)`, [1, 1]);

      // Преподаватель
      db.run(`INSERT INTO teachers (user_id) VALUES (?)`, [2]);

      // Предмет
      db.run(`INSERT INTO subjects (id, name, teacher_id) VALUES (?, ?, ?)`, [1, 'Математика', 1]);

      // Расписание (только 1 запись)
      db.run(`INSERT INTO schedule (group_id, subject_id, day_of_week, time) VALUES (?, ?, ?, ?)`,
        [1, 1, 1, '10:00']
      );

      console.log('✅ Тестовые данные добавлены');
    });
  });
};