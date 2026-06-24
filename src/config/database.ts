import sqlite3 from 'sqlite3';
import path from 'path';

const dbPath = path.join(__dirname, '../../database.sqlite');

export const db = new sqlite3.Database(dbPath, (err) => {
  if (err) {
    console.error('❌ Ошибка подключения к БД:', err.message);
  } else {
    console.log('✅ Подключено к SQLite');
  }
});

// Создание таблиц
export const initDb = () => {
  db.serialize(() => {
    // Пользователи
    db.run(`
      CREATE TABLE IF NOT EXISTS users (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT,
        email TEXT UNIQUE,
        password TEXT,
        role TEXT CHECK(role IN ('student', 'teacher'))
      )
    `);

    // Группы
    db.run(`
      CREATE TABLE IF NOT EXISTS groups (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT
      )
    `);

    // Студенты
    db.run(`
      CREATE TABLE IF NOT EXISTS students (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        user_id INTEGER,
        group_id INTEGER,
        FOREIGN KEY (user_id) REFERENCES users(id),
        FOREIGN KEY (group_id) REFERENCES groups(id)
      )
    `);

    // Преподаватели
    db.run(`
      CREATE TABLE IF NOT EXISTS teachers (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        user_id INTEGER,
        FOREIGN KEY (user_id) REFERENCES users(id)
      )
    `);

    // Предметы
    db.run(`
      CREATE TABLE IF NOT EXISTS subjects (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT,
        teacher_id INTEGER,
        FOREIGN KEY (teacher_id) REFERENCES teachers(id)
      )
    `);

    // Расписание
    db.run(`
      CREATE TABLE IF NOT EXISTS schedule (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        group_id INTEGER,
        subject_id INTEGER,
        day_of_week INTEGER,
        time TEXT,
        FOREIGN KEY (group_id) REFERENCES groups(id),
        FOREIGN KEY (subject_id) REFERENCES subjects(id)
      )
    `);

    // Оценки
    db.run(`
      CREATE TABLE IF NOT EXISTS grades (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        student_id INTEGER,
        subject_id INTEGER,
        date TEXT,
        grade INTEGER CHECK(grade BETWEEN 1 AND 10),
        type TEXT CHECK(type IN ('lab', 'control', 'practice')),
        FOREIGN KEY (student_id) REFERENCES students(id),
        FOREIGN KEY (subject_id) REFERENCES subjects(id)
      )
    `);

    // Посещаемость
    db.run(`
      CREATE TABLE IF NOT EXISTS attendance (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        student_id INTEGER,
        schedule_id INTEGER,
        date TEXT,
        status TEXT CHECK(status IN ('present', 'late', 'absent')),
        FOREIGN KEY (student_id) REFERENCES students(id),
        FOREIGN KEY (schedule_id) REFERENCES schedule(id)
      )
    `);

    // Лабораторные работы
    db.run(`
      CREATE TABLE IF NOT EXISTS labs (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        subject_id INTEGER,
        title TEXT,
        description TEXT,
        deadline TEXT,
        max_score INTEGER,
        FOREIGN KEY (subject_id) REFERENCES subjects(id)
      )
    `);

    // Сдачи лабораторных
    db.run(`
      CREATE TABLE IF NOT EXISTS submissions (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        lab_id INTEGER,
        student_id INTEGER,
        file_path TEXT,
        status TEXT CHECK(status IN ('pending', 'checked')),
        score INTEGER,
        comment TEXT,
        FOREIGN KEY (lab_id) REFERENCES labs(id),
        FOREIGN KEY (student_id) REFERENCES students(id)
      )
    `);

    // Команды
    db.run(`
      CREATE TABLE IF NOT EXISTS teams (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        lab_id INTEGER,
        name TEXT,
        FOREIGN KEY (lab_id) REFERENCES labs(id)
      )
    `);

    // Участники команд
    db.run(`
      CREATE TABLE IF NOT EXISTS team_members (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        team_id INTEGER,
        student_id INTEGER,
        FOREIGN KEY (team_id) REFERENCES teams(id),
        FOREIGN KEY (student_id) REFERENCES students(id)
      )
    `);

    console.log('✅ Таблицы созданы');
  });
};