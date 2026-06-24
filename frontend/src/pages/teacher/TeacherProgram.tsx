import { useState, useEffect } from 'react';

const TeacherProgram = ({ userId }: { userId: number }) => {
  const [subjects, setSubjects] = useState<any[]>([]);
  const [selectedSubject, setSelectedSubject] = useState<number | null>(null);
  const [topics, setTopics] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetch(`http://localhost:3000/api/teacher/subjects/${userId}`, {
      headers: { Authorization: `Bearer ${localStorage.getItem('token')}` },
    })
      .then((res) => res.json())
      .then((data) => setSubjects(data || []))
      .catch(() => {});
  }, [userId]);

  const loadTopics = () => {
    if (!selectedSubject) return;
    setLoading(true);
    const token = localStorage.getItem('token');
    fetch(`http://localhost:3000/api/topics/${selectedSubject}`, {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then((res) => res.json())
      .then((data) => {
        setTopics(data || []);
        setLoading(false);
      })
      .catch(() => {
        setTopics([]);
        setLoading(false);
      });
  };

  return (
    <div>
      <h2>📘 Программа по предмету</h2>

      <div style={{ display: 'flex', gap: '16px', marginBottom: '20px', flexWrap: 'wrap' }}>
        <select
          value={selectedSubject || ''}
          onChange={(e) => setSelectedSubject(Number(e.target.value))}
          style={{ padding: '8px', border: '1px solid #ccc', borderRadius: '4px' }}
        >
          <option value="">Выберите предмет</option>
          {subjects.map((s) => (
            <option key={s.id} value={s.id}>{s.name}</option>
          ))}
        </select>

        <button
          onClick={loadTopics}
          style={{ padding: '8px 16px', background: '#007bff', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}
        >
          Показать программу
        </button>
      </div>

      {loading && <p>⏳ Загрузка...</p>}

      {!loading && topics.length === 0 && (
        <p style={{ color: '#666' }}>📭 Нет тем для этого предмета</p>
      )}

      {!loading && topics.length > 0 && (
        <table style={{ width: '100%', borderCollapse: 'collapse', marginTop: '16px' }}>
          <thead>
            <tr style={{ background: '#f0f0f0' }}>
              <th style={{ border: '1px solid #ccc', padding: '8px' }}>Тема</th>
              <th style={{ border: '1px solid #ccc', padding: '8px' }}>Тип</th>
              <th style={{ border: '1px solid #ccc', padding: '8px' }}>Дедлайн</th>
              <th style={{ border: '1px solid #ccc', padding: '8px' }}>Описание</th>
            </tr>
          </thead>
          <tbody>
            {topics.map((topic) => (
              <tr key={topic.id}>
                <td style={{ border: '1px solid #ccc', padding: '8px' }}>{topic.title}</td>
                <td style={{ border: '1px solid #ccc', padding: '8px' }}>{topic.type}</td>
                <td style={{ border: '1px solid #ccc', padding: '8px' }}>{topic.deadline || '—'}</td>
                <td style={{ border: '1px solid #ccc', padding: '8px' }}>{topic.description || '—'}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default TeacherProgram;