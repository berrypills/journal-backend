import { db, initDb } from '../config/database';
import bcrypt from 'bcryptjs';

export const seedDatabase = () => {
  initDb();

  db.serialize(() => {
    // Студент
    const studentPassword = bcrypt.hashSync('student123', 10);
    db.run(`INSERT OR IGNORE INTO users (name, email, password, role) VALUES (?, ?, ?, ?)`,
      ['Иван Студент', 'student@mail.com', studentPassword, 'student']
    );

    // Преподаватель
    const teacherPassword = bcrypt.hashSync('teacher123', 10);
    db.run(`INSERT OR IGNORE INTO users (name, email, password, role) VALUES (?, ?, ?, ?)`,
      ['Анна Преподаватель', 'teacher@mail.com', teacherPassword, 'teacher']
    );

    // Группа
    db.run(`INSERT OR IGNORE INTO groups (id, name) VALUES (?, ?)`, [1, 'Группа 101']);

    // Студент → группа
    db.run(`INSERT OR IGNORE INTO students (user_id, group_id) VALUES (?, ?)`, [1, 1]);

    // Преподаватель
    db.run(`INSERT OR IGNORE INTO teachers (user_id) VALUES (?)`, [2]);

    // Предмет
    db.run(`INSERT OR IGNORE INTO subjects (id, name, teacher_id) VALUES (?, ?, ?)`, [1, 'Математика', 1]);

    // Расписание
    db.run(`INSERT OR IGNORE INTO schedule (group_id, subject_id, day_of_week, time) VALUES (?, ?, ?, ?)`,
      [1, 1, 1, '10:00']
    );

    console.log('✅ Тестовые данные добавлены');
  });
};