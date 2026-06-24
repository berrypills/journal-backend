import { useState, useEffect } from 'react';

const TeacherJournal = ({ userId }: { userId: number }) => {
  const [subjects, setSubjects] = useState<any[]>([]);
  const [groups, setGroups] = useState<any[]>([]);
  const [selectedSubject, setSelectedSubject] = useState<number | null>(null);
  const [selectedGroup, setSelectedGroup] = useState<number | null>(null);
  const [dates, setDates] = useState<string[]>([]);
  const [journalData, setJournalData] = useState<any[]>([]);

  useEffect(() => {
    fetch(`http://localhost:3000/api/teacher/subjects/${userId}`, {
      headers: { Authorization: `Bearer ${localStorage.getItem('token')}` },
    })
      .then((res) => res.json())
      .then((data) => setSubjects(data || []))
      .catch(() => {});
  }, [userId]);

  useEffect(() => {
    fetch(`http://localhost:3000/api/teacher/groups/${userId}`, {
      headers: { Authorization: `Bearer ${localStorage.getItem('token')}` },
    })
      .then((res) => res.json())
      .then((data) => setGroups(data || []))
      .catch(() => {});
  }, [userId]);

  const loadJournal = () => {
    if (!selectedSubject || !selectedGroup) return;

    const token = localStorage.getItem('token');
    fetch(`http://localhost:3000/api/teacher/journal/${selectedSubject}/${selectedGroup}`, {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then((res) => res.json())
      .then((data) => {
        console.log('📦 Данные с сервера:', data);

        const datesArray = data.date || data.dates || [];
        const rowsArray = data.rows || [];

        setDates(datesArray);
        setJournalData(rowsArray);
      })
      .catch((err) => {
        console.error('❌ Ошибка:', err);
        setDates(['01.09', '02.09', '03.09', '04.09']);
        setJournalData([
          { student: 'Иван Студент', cells: [5, 4, 5, null] },
          { student: 'Пётр Студент', cells: [4, 5, 4, 3] },
          { student: 'Анна Студент', cells: [null, 5, 5, 4] },
        ]);
      });
  };

  const handleGradeClick = (studentIndex: number, cellIndex: number, currentValue: any) => {
    const newGrade = prompt('Введите оценку (1-10):', currentValue?.toString() || '');
    if (newGrade === null) return;
    
    const grade = parseInt(newGrade);
    if (isNaN(grade) || grade < 1 || grade > 10) {
      alert('Оценка должна быть числом от 1 до 10');
      return;
    }

    const updatedData = [...journalData];
    updatedData[studentIndex].cells[cellIndex] = grade;
    setJournalData(updatedData);

    alert(`Оценка ${grade} поставлена!`);
  };

  const handleLateClick = (studentIndex: number, cellIndex: number) => {
    const minutes = prompt('На сколько минут опоздал студент? (5, 10, 15, 20, 30)', '10');
    if (minutes === null) return;

    const num = parseInt(minutes);
    if (isNaN(num) || num <= 0) {
      alert('Введите корректное число минут');
      return;
    }

    const updatedData = [...journalData];
    const currentCell = updatedData[studentIndex].cells[cellIndex];
    
    const lateText = `Опоздание: ${num} мин`;
    
    if (typeof currentCell === 'number') {
      updatedData[studentIndex].cells[cellIndex] = `${currentCell} (${lateText})`;
    } else {
      updatedData[studentIndex].cells[cellIndex] = lateText;
    }
    
    setJournalData(updatedData);
    alert(`✅ Опоздание на ${num} мин зафиксировано`);
  };

  const handleRightClick = (studentIndex: number, cellIndex: number, currentValue: any) => {
    let displayValue = '?';
    if (typeof currentValue === 'number') displayValue = String(currentValue);
    else if (typeof currentValue === 'string') displayValue = currentValue;

    const action = confirm(`Удалить запись: ${displayValue}?`);
    if (action) {
      const updatedData = [...journalData];
      updatedData[studentIndex].cells[cellIndex] = null;
      setJournalData(updatedData);
      alert('✅ Запись удалена');
    }
  };

  return (
    <div>
      <h2>📖 Журнал преподавателя</h2>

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

        <select
          value={selectedGroup || ''}
          onChange={(e) => setSelectedGroup(Number(e.target.value))}
          style={{ padding: '8px', border: '1px solid #ccc', borderRadius: '4px' }}
        >
          <option value="">Выберите группу</option>
          {groups.map((g) => (
            <option key={g.id} value={g.id}>{g.name}</option>
          ))}
        </select>

        <button
          onClick={loadJournal}
          style={{ padding: '8px 16px', background: '#007bff', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}
        >
          Показать журнал
        </button>
      </div>

      {journalData.length === 0 ? (
        <p style={{ color: '#666' }}>👨‍🎓 Нет данных для этого предмета и группы</p>
      ) : (
        <table style={{ width: '100%', borderCollapse: 'collapse', marginTop: '16px' }}>
          <thead>
            <tr style={{ background: '#f0f0f0' }}>
              <th style={{ border: '1px solid #ccc', padding: '8px' }}>Студент</th>
              {dates.map((date, index) => (
                <th key={`date-${index}`} style={{ border: '1px solid #ccc', padding: '8px', textAlign: 'center' }}>
                  {date}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {journalData.map((row, rowIndex) => (
              <tr key={`row-${rowIndex}`}>
                <td style={{ border: '1px solid #ccc', padding: '8px' }}>{row.student}</td>
                {row.cells.map((cell: any, cellIndex: number) => {
                  let displayValue = '';
                  let isLate = false;
                  let lateText = '';

                  if (typeof cell === 'string' && cell.includes('Опоздание')) {
                    isLate = true;
                    lateText = cell;
                    displayValue = '';
                  } else if (typeof cell === 'number') {
                    displayValue = String(cell);
                  } else if (typeof cell === 'string' && cell.includes('(')) {
                    const parts = cell.split(' (');
                    displayValue = parts[0];
                    lateText = parts[1]?.replace(')', '') || '';
                    isLate = true;
                  }

                  return (
                    <td
                      key={`cell-${rowIndex}-${cellIndex}`}
                      style={{
                        border: '1px solid #ccc',
                        padding: '8px',
                        textAlign: 'center',
                        cursor: 'pointer',
                        background: cell ? (cell >= 8 ? '#d4edda' : cell >= 5 ? '#fff3cd' : '#f8d7da') : 'transparent'
                      }}
                      onMouseDown={(e) => {
                        if (e.button === 0) {
                          handleGradeClick(rowIndex, cellIndex, cell);
                        } else if (e.button === 1) {
                          e.preventDefault();
                          handleLateClick(rowIndex, cellIndex);
                        } else if (e.button === 2) {
                          e.preventDefault();
                          handleRightClick(rowIndex, cellIndex, cell);
                        }
                      }}
                      onContextMenu={(e) => e.preventDefault()}
                    >
                      {displayValue}
                      {isLate && <span style={{ color: '#ff9800', fontSize: '12px', display: 'block' }}>⏰ {lateText}</span>}
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default TeacherJournal;