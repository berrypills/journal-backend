import { useState, useEffect } from 'react';

const TeacherLabs = ({ userId }: { userId: number }) => {
  const [subjects, setSubjects] = useState<any[]>([]);
  const [selectedSubject, setSelectedSubject] = useState<number | null>(null);
  const [labs, setLabs] = useState<any[]>([]);
  const [selectedLab, setSelectedLab] = useState<number | null>(null);
  const [submissions, setSubmissions] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [selectedSubmission, setSelectedSubmission] = useState<any>(null);
  const [score, setScore] = useState('');
  const [comment, setComment] = useState('');

  useEffect(() => {
    fetch(`http://localhost:3000/api/teacher/subjects/${userId}`, {
      headers: { Authorization: `Bearer ${localStorage.getItem('token')}` },
    })
      .then((res) => res.json())
      .then((data) => setSubjects(data || []))
      .catch(() => {});
  }, [userId]);

  const loadLabs = () => {
    if (!selectedSubject) return;
    setLoading(true);
    const token = localStorage.getItem('token');
    fetch(`http://localhost:3000/api/labs/subject/${selectedSubject}`, {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then((res) => res.json())
      .then((data) => {
        setLabs(data || []);
        setLoading(false);
      })
      .catch(() => {
        setLabs([]);
        setLoading(false);
      });
  };

  const loadSubmissions = (labId: number) => {
    setSelectedLab(labId);
    const token = localStorage.getItem('token');
    fetch(`http://localhost:3000/api/labs/${labId}/submissions`, {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then((res) => res.json())
      .then((data) => {
        setSubmissions(data || []);
      })
      .catch(() => setSubmissions([]));
  };

  const openModal = (submission: any) => {
    setSelectedSubmission(submission);
    setScore(submission.score || '');
    setComment(submission.comment || '');
    setShowModal(true);
  };

 const saveReview = () => {
  if (!selectedSubmission) return;
  const token = localStorage.getItem('token');
  console.log('📤 Отправка:', {
    id: selectedSubmission.id,
    studentId: selectedSubmission.student_id,
    score: parseInt(score) || null,
    comment: comment,
    status: 'checked'
  });

  fetch(`http://localhost:3000/api/labs/submission/${selectedSubmission.id}`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({
      studentId: selectedSubmission.student_id,
      score: parseInt(score) || null,
      comment: comment,
      status: 'checked',
    }),
  })
    .then((res) => {
      console.log('📡 Статус ответа:', res.status);
      return res.json();
    })
    .then((data) => {
      console.log('📦 Ответ сервера:', data);
      alert('Оценка сохранена');
      setShowModal(false);
      if (selectedLab) loadSubmissions(selectedLab);
    })
    .catch((err) => {
      console.error('❌ Ошибка:', err);
      alert('Ошибка сохранения');
    });
};

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'checked': return { text: 'Проверено', color: '#28a745' };
      case 'pending': return { text: 'На проверке', color: '#ffc107' };
      default: return { text: 'Не сдано', color: '#dc3545' };
    }
  };

  return (
    <div>
      <h2>Сдача лабораторных</h2>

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
          onClick={loadLabs}
          style={{ padding: '8px 16px', background: '#007bff', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}
        >
          Показать лабораторные
        </button>
      </div>

      {loading && <p>Загрузка...</p>}

      {!loading && labs.length === 0 && (
        <p style={{ color: '#666' }}>Нет лабораторных для этого предмета</p>
      )}

      {!loading && labs.length > 0 && (
        <div>
          <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', marginBottom: '20px' }}>
            {labs.map((lab) => (
              <button
                key={lab.id}
                onClick={() => loadSubmissions(lab.id)}
                style={{
                  padding: '8px 16px',
                  background: selectedLab === lab.id ? '#007bff' : '#f0f0f0',
                  color: selectedLab === lab.id ? 'white' : '#333',
                  border: '1px solid #ccc',
                  borderRadius: '4px',
                  cursor: 'pointer',
                }}
              >
                {lab.title}
              </button>
            ))}
          </div>

          {submissions.length === 0 && selectedLab && (
            <p style={{ color: '#666' }}>Нет сдач для этой лабораторной</p>
          )}

          {submissions.length > 0 && (
            <table style={{ width: '100%', borderCollapse: 'collapse', marginTop: '16px' }}>
              <thead>
                <tr style={{ background: '#f0f0f0' }}>
                  <th style={{ border: '1px solid #ccc', padding: '8px' }}>Студент</th>
                  <th style={{ border: '1px solid #ccc', padding: '8px' }}>Статус</th>
                  <th style={{ border: '1px solid #ccc', padding: '8px' }}>Файл</th>
                  <th style={{ border: '1px solid #ccc', padding: '8px' }}>Оценка</th>
                  <th style={{ border: '1px solid #ccc', padding: '8px' }}>Действия</th>
                </tr>
              </thead>
              <tbody>
                {submissions.map((sub) => {
                  const status = getStatusBadge(sub.status);
                  return (
                    <tr key={sub.id}>
                      <td style={{ border: '1px solid #ccc', padding: '8px' }}>{sub.student_name}</td>
                      <td style={{ border: '1px solid #ccc', padding: '8px', color: status.color }}>
                        {status.text}
                      </td>
                      <td style={{ border: '1px solid #ccc', padding: '8px' }}>
                        {sub.file_url ? (
                          <a href={`/uploads/${sub.file_url}`} target="_blank" rel="noreferrer">
                            Скачать
                          </a>
                        ) : '—'}
                      </td>
                      <td style={{ border: '1px solid #ccc', padding: '8px' }}>
                        {sub.score !== null ? sub.score : '—'}
                      </td>
                      <td style={{ border: '1px solid #ccc', padding: '8px' }}>
                        <button
                          onClick={() => openModal(sub)}
                          style={{
                            padding: '4px 12px',
                            background: '#007bff',
                            color: 'white',
                            border: 'none',
                            borderRadius: '4px',
                            cursor: 'pointer',
                          }}
                        >
                          Проверить
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          )}
        </div>
      )}

      {showModal && selectedSubmission && (
        <div
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
            background: 'rgba(0,0,0,0.5)',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            zIndex: 1000,
          }}
          onClick={() => setShowModal(false)}
        >
          <div
            style={{
              background: 'white',
              padding: '30px',
              borderRadius: '8px',
              maxWidth: '500px',
              width: '100%',
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <h3>Проверка работы</h3>
            <p><strong>Студент:</strong> {selectedSubmission.student_name}</p>
            <div style={{ marginBottom: '10px' }}>
              <label>Оценка (1-10):</label>
              <input
                type="number"
                value={score}
                onChange={(e) => setScore(e.target.value)}
                min="1"
                max="10"
                style={{ width: '100%', padding: '8px', marginTop: '4px', border: '1px solid #ccc', borderRadius: '4px' }}
              />
            </div>
            <div style={{ marginBottom: '10px' }}>
              <label>Комментарий:</label>
              <textarea
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                style={{ width: '100%', padding: '8px', marginTop: '4px', border: '1px solid #ccc', borderRadius: '4px', minHeight: '80px' }}
                placeholder="Введите комментарий..."
              />
            </div>
            <div style={{ display: 'flex', gap: '10px', marginTop: '16px' }}>
              <button
                onClick={saveReview}
                style={{
                  padding: '8px 16px',
                  background: '#28a745',
                  color: 'white',
                  border: 'none',
                  borderRadius: '4px',
                  cursor: 'pointer',
                }}
              >
                Сохранить
              </button>
              <button
                onClick={() => setShowModal(false)}
                style={{
                  padding: '8px 16px',
                  background: '#dc3545',
                  color: 'white',
                  border: 'none',
                  borderRadius: '4px',
                  cursor: 'pointer',
                }}
              >
                Отмена
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default TeacherLabs;