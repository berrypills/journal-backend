import { useState, useEffect } from 'react';
import Login from './pages/Login';
import StudentHome from './pages/student/StudentHome';
import StudentJournal from './pages/student/StudentJournal';
import StudentSubject from './pages/student/StudentSubject';
import StudentLab from './pages/student/StudentLab';
import Layout from './components/Layout';

function App() {
  const [userId, setUserId] = useState<number | null>(() => {
    const saved = localStorage.getItem('userId');
    return saved ? Number(saved) : null;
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
    return <Login onLogin={(t: string, id: number) => {
      localStorage.setItem('token', t);
      localStorage.setItem('userId', String(id));
      setUserId(id);
    }} />;
  }

  if (userId === null) {
    return <div>⏳ Загрузка...</div>;
  }

  const renderPage = () => {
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