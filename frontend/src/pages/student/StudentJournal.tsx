import { useState, useEffect } from 'react';

const StudentJournal = ({ userId }: { userId: number }) => {
  const [entries, setEntries] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem('token');
    fetch(`http://localhost:3000/api/student/dashboard/${userId}`, {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then((res) => res.json())
      .then((data) => {
        setEntries(data.journal || []);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, [userId]);

  if (loading) return <div>⏳ Загрузка...</div>;

  if (entries.length === 0) {
    return (
      <div>
        <h2>📖 Журнал успеваемости</h2>
        <p style={{ color: '#666' }}>📭 Здесь пока нет данных.</p>
      </div>
    );
  }

  return (
    <div>
      <h2>📖 Журнал успеваемости</h2>
      <table style={{ width: '100%', borderCollapse: 'collapse', marginTop: '16px' }}>
        <thead>
          <tr style={{ background: '#f0f0f0' }}>
            <th style={{ border: '1px solid #ccc', padding: '8px' }}>Дата</th>
            <th style={{ border: '1px solid #ccc', padding: '8px' }}>Оценка</th>
            <th style={{ border: '1px solid #ccc', padding: '8px' }}>Посещаемость</th>
          </tr>
        </thead>
        <tbody>
          {entries.map((item: any, index: number) => (
            <tr key={`journal-${index}`}>
              <td style={{ border: '1px solid #ccc', padding: '8px' }}>{item.date}</td>
              <td style={{ border: '1px solid #ccc', padding: '8px' }}>{item.grade}</td>
              <td style={{ border: '1px solid #ccc', padding: '8px' }}>{item.attendance}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default StudentJournal;