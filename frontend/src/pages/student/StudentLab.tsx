import { useState, useEffect } from 'react';

const StudentLab = ({ userId }: { userId: number }) => {
  const [labs, setLabs] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem('token');
    fetch(`http://localhost:3000/api/student/dashboard/${userId}`, {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then((res) => res.json())
      .then((data) => {
        setLabs(data.labs || []);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, [userId]);

  if (loading) return <div>⏳ Загрузка...</div>;

  if (labs.length === 0) {
    return (
      <div>
        <h2>🧪 Лабораторные работы</h2>
        <p style={{ color: '#666' }}>📭 Здесь пока нет лабораторных.</p>
      </div>
    );
  }

  const getStatusColor = (status: string | null) => {
    if (status === 'checked') return 'green';
    if (status === 'pending') return 'orange';
    return 'red';
  };

  const getStatusText = (status: string | null) => {
    if (status === 'checked') return '✅ Проверено';
    if (status === 'pending') return '⏳ На проверке';
    return '❌ Не сдано';
  };

  return (
    <div>
      <h2>🧪 Лабораторные работы</h2>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginTop: '16px' }}>
        {labs.map((lab: any, index: number) => (
          <div key={`lab-${index}`} style={{ background: 'white', padding: '16px', borderRadius: '8px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)' }}>
            <strong>{lab.title}</strong>
            <p style={{ margin: '4px 0 0', color: '#666' }}>📅 Дедлайн: {lab.deadline}</p>
            <p style={{ margin: '4px 0 0', color: getStatusColor(lab.submission_status) }}>
              {getStatusText(lab.submission_status)}
            </p>
            {lab.submission_score && (
              <p style={{ margin: '4px 0 0', fontWeight: 'bold' }}>⭐ Оценка: {lab.submission_score}</p>
            )}
            {lab.submission_comment && (
              <p style={{ margin: '4px 0 0', color: '#555' }}>💬 {lab.submission_comment}</p>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default StudentLab;