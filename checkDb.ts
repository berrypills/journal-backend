import { db } from './src/config/database';

console.log('📊 Проверка базы данных...\n');

// 1. Все пользователи
db.all("SELECT id, name, email, role FROM users", (err, rows) => {
  if (err) console.error('Ошибка users:', err);
  else console.log('👤 Users:', rows);
});

// 2. Студенты
db.all("SELECT * FROM students", (err, rows) => {
  if (err) console.error('Ошибка students:', err);
  else console.log('🎓 Students:', rows);
});

// 3. Группы
db.all("SELECT * FROM groups", (err, rows) => {
  if (err) console.error('Ошибка groups:', err);
  else console.log('📚 Groups:', rows);
});

// 4. Предметы
db.all("SELECT * FROM subjects", (err, rows) => {
  if (err) console.error('Ошибка subjects:', err);
  else console.log('📖 Subjects:', rows);
});

// 5. Расписание
db.all("SELECT * FROM schedule", (err, rows) => {
  if (err) console.error('Ошибка schedule:', err);
  else console.log('📅 Schedule:', rows);
});

// 6. Расписание для студента с id = 1
db.all(`
  SELECT s.id, s.day_of_week, s.time, sub.name as subject
  FROM schedule s
  JOIN subjects sub ON sub.id = s.subject_id
  WHERE s.group_id = (SELECT group_id FROM students WHERE user_id = 1)
`, (err, rows) => {
  if (err) console.error('Ошибка расписания студента:', err);
  else console.log('🎯 Schedule for student (user_id=1):', rows);
});