import { useState, useEffect } from 'react';

const StudentHome = ({ userId }: { userId: number }) => {
  const [schedule, setSchedule] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem('token');
    fetch(`http://localhost:3000/api/student/dashboard/${userId}`, {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then((res) => res.json())
      .then((data) => {
        setSchedule(data.schedule || []);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, [userId]);

  if (loading) return <div>⏳ Загрузка...</div>;

  return (
    <div>
      <h1>📚 Расписание</h1>
      <table style={{ width: '100%', borderCollapse: 'collapse', marginTop: '16px' }}>
        <thead>
          <tr style={{ background: '#f0f0f0' }}>
            <th style={{ border: '1px solid #ccc', padding: '8px' }}>День</th>
            <th style={{ border: '1px solid #ccc', padding: '8px' }}>Предмет</th>
            <th style={{ border: '1px solid #ccc', padding: '8px' }}>Время</th>
          </tr>
        </thead>
        <tbody>
          {schedule.map((item: any) => (
            <tr key={item.id}>
              <td style={{ border: '1px solid #ccc', padding: '8px' }}>{item.day_of_week}</td>
              <td style={{ border: '1px solid #ccc', padding: '8px' }}>{item.subject}</td>
              <td style={{ border: '1px solid #ccc', padding: '8px' }}>{item.time}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default StudentHome;