import { useState, useEffect } from 'react';

const StudentSubject = ({ userId }: { userId: number }) => {
  const [subjects, setSubjects] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem('token');
    fetch(`http://localhost:3000/api/student/dashboard/${userId}`, {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then((res) => res.json())
      .then((data) => {
        setSubjects(data.subjects || []);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, [userId]);

  if (loading) return <div>⏳ Загрузка...</div>;

  if (subjects.length === 0) {
    return (
      <div>
        <h2>📘 Мои предметы</h2>
        <p style={{ color: '#666' }}>📭 У вас пока нет предметов.</p>
      </div>
    );
  }

  return (
    <div>
      <h2>📘 Мои предметы</h2>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))', gap: '16px', marginTop: '16px' }}>
        {subjects.map((subject: any, index: number) => (
          <div key={`subject-${index}`} style={{ background: 'white', padding: '16px', borderRadius: '8px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)' }}>
            <h3 style={{ margin: 0 }}>{subject.name}</h3>
            {subject.teacher && (
              <p style={{ margin: '8px 0 0', color: '#666' }}>👨‍🏫 {subject.teacher}</p>
            )}
            {subject.average && (
              <p style={{ margin: '4px 0 0', fontWeight: 'bold' }}>⭐ Средний балл: {subject.average}</p>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default StudentSubject;