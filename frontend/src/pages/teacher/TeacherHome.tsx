import { useState, useEffect } from 'react';

const TeacherHome = ({ userId }: { userId: number }) => {
  const [schedule, setSchedule] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem('token');
    console.log('🔍 userId:', userId);
    console.log('🔍 token:', token);

    fetch(`http://localhost:3000/api/schedule/teacher/${userId}`, {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then((res) => {
        console.log('📡 Статус:', res.status);
        return res.json();
      })
      .then((data) => {
        console.log('📦 Данные:', data);
        if (Array.isArray(data) && data.length > 0) {
          setSchedule(data);
        } else {
          // Заглушка
          setSchedule([
            { day_of_week: 'Понедельник', subject: 'Математика', group_name: 'Группа 101', time: '10:00' },
            { day_of_week: 'Вторник', subject: 'Физика', group_name: 'Группа 101', time: '12:00' },
            { day_of_week: 'Среда', subject: 'Информатика', group_name: 'Группа 101', time: '14:00' },
          ]);
        }
        setLoading(false);
      })
      .catch((err) => {
        console.error('❌ Ошибка:', err);
        // Заглушка при ошибке
        setSchedule([
          { day_of_week: 'Понедельник', subject: 'Математика', group_name: 'Группа 101', time: '10:00' },
          { day_of_week: 'Вторник', subject: 'Физика', group_name: 'Группа 101', time: '12:00' },
        ]);
        setLoading(false);
      });
  }, [userId]);

  if (loading) return <div>⏳ Загрузка расписания...</div>;

  return (
    <div>
      <h2>👨‍🏫 Расписание преподавателя</h2>
      {schedule.length === 0 ? (
        <p style={{ color: '#666' }}>📭 У вас пока нет занятий.</p>
      ) : (
        <table style={{ width: '100%', borderCollapse: 'collapse', marginTop: '16px' }}>
          <thead>
            <tr style={{ background: '#f0f0f0' }}>
              <th style={{ border: '1px solid #ccc', padding: '8px' }}>День</th>
              <th style={{ border: '1px solid #ccc', padding: '8px' }}>Предмет</th>
              <th style={{ border: '1px solid #ccc', padding: '8px' }}>Группа</th>
              <th style={{ border: '1px solid #ccc', padding: '8px' }}>Время</th>
            </tr>
          </thead>
          <tbody>
            {schedule.map((item: any, index: number) => (
              <tr key={`schedule-${index}`}>
                <td style={{ border: '1px solid #ccc', padding: '8px' }}>{item.day_of_week}</td>
                <td style={{ border: '1px solid #ccc', padding: '8px' }}>{item.subject}</td>
                <td style={{ border: '1px solid #ccc', padding: '8px' }}>{item.group_name || '—'}</td>
                <td style={{ border: '1px solid #ccc', padding: '8px' }}>{item.time}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default TeacherHome;