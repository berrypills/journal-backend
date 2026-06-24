import { useState, useEffect } from 'react';
import Login from './pages/Login';
import StudentHome from './pages/student/StudentHome';
import StudentJournal from './pages/student/StudentJournal';
import StudentSubject from './pages/student/StudentSubject';
import StudentLab from './pages/student/StudentLab';
import TeacherHome from './pages/teacher/TeacherHome';
import TeacherJournal from './pages/teacher/TeacherJournal';
import TeacherProgram from './pages/teacher/TeacherProgram';
import TeacherLabs from './pages/teacher/TeacherLabs';
import Layout from './components/Layout';

function App() {
  const [userId, setUserId] = useState<number | null>(() => {
    const saved = localStorage.getItem('userId');
    return saved ? Number(saved) : null;
  });
  const [role, setRole] = useState<string | null>(() => {
    return localStorage.getItem('role') || null;
  });
  const [page, setPage] = useState('home');
  const token = localStorage.getItem('token');

  useEffect(() => {
    if (token && userId === null) {
      const saved = localStorage.getItem('userId');
      if (saved) setUserId(Number(saved));
    }
  }, [token, userId]);

  if (!token) {
    return <Login onLogin={(t: string, id: number, role: string) => {
      localStorage.setItem('token', t);
      localStorage.setItem('userId', String(id));
      localStorage.setItem('role', role);
      setUserId(id);
      setRole(role);
    }} />;
  }

  if (userId === null) {
    return <div>Загрузка...</div>;
  }

  const renderPage = () => {
    // Если роль teacher — показываем преподавательскую часть
    if (role === 'teacher') {
      switch (page) {
        case 'home':
          return <TeacherHome userId={userId} />;
        case 'journal':
          return <TeacherJournal userId={userId} />;
        case 'subjects':
          return <TeacherProgram userId={userId} />;
        case 'labs':
          return <TeacherLabs userId={userId} />;
        default:
          return <TeacherHome userId={userId} />;
      }
    }

    // Иначе — студенческая часть
    switch (page) {
      case 'home':
        return <StudentHome userId={userId} />;
      case 'journal':
        return <StudentJournal userId={userId} />;
      case 'subjects':
        return <StudentSubject userId={userId} />;
      case 'labs':
        return <StudentLab userId={userId} />;
      default:
        return <StudentHome userId={userId} />;
    }
  };

  return (
    <Layout onNavigate={setPage} currentPage={page}>
      {renderPage()}
    </Layout>
  );
}

export default App;