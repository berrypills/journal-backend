import React from 'react';

interface LayoutProps {
  children: React.ReactNode;
  onNavigate: (page: string) => void;
  currentPage: string;
}

const Layout = ({ children, onNavigate, currentPage }: LayoutProps) => {
  const role = localStorage.getItem('role') || 'student';
  const roleLabel = role === 'teacher' ? ' Преподаватель' : 'Студент';

  return (
    <div>
      {/* Шапка */}
      <div style={{ background: '#333', color: 'white', padding: '15px 20px', display: 'flex', gap: '20px', flexWrap: 'wrap', alignItems: 'center' }}>
        <span style={{ fontWeight: 'bold', fontSize: '20px' }}>{roleLabel}</span>

        <button onClick={() => onNavigate('home')} style={{ background: currentPage === 'home' ? '#555' : 'transparent', color: 'white', border: 'none', padding: '8px 16px', cursor: 'pointer', borderRadius: '4px' }}>
          🏠 Главная
        </button>

        {role === 'teacher' ? (
          <>
            <button onClick={() => onNavigate('journal')} style={{ background: currentPage === 'journal' ? '#555' : 'transparent', color: 'white', border: 'none', padding: '8px 16px', cursor: 'pointer', borderRadius: '4px' }}>
              📖 Журнал
            </button>
            <button onClick={() => onNavigate('subjects')} style={{ background: currentPage === 'subjects' ? '#555' : 'transparent', color: 'white', border: 'none', padding: '8px 16px', cursor: 'pointer', borderRadius: '4px' }}>
              📘 Программа
            </button>
            <button onClick={() => onNavigate('labs')} style={{ background: currentPage === 'labs' ? '#555' : 'transparent', color: 'white', border: 'none', padding: '8px 16px', cursor: 'pointer', borderRadius: '4px' }}>
              🧪 Лабы
            </button>
          </>
        ) : (
          <>
            <button onClick={() => onNavigate('journal')} style={{ background: currentPage === 'journal' ? '#555' : 'transparent', color: 'white', border: 'none', padding: '8px 16px', cursor: 'pointer', borderRadius: '4px' }}>
              Журнал
            </button>
            <button onClick={() => onNavigate('subjects')} style={{ background: currentPage === 'subjects' ? '#555' : 'transparent', color: 'white', border: 'none', padding: '8px 16px', cursor: 'pointer', borderRadius: '4px' }}>
              Предметы
            </button>
            <button onClick={() => onNavigate('labs')} style={{ background: currentPage === 'labs' ? '#555' : 'transparent', color: 'white', border: 'none', padding: '8px 16px', cursor: 'pointer', borderRadius: '4px' }}>
              Лабы
            </button>
          </>
        )}

        <button onClick={() => { localStorage.clear(); window.location.href = '/'; }} style={{ background: '#dc3545', color: 'white', border: 'none', padding: '8px 16px', cursor: 'pointer', borderRadius: '4px', marginLeft: 'auto' }}>
          Выйти
        </button>
      </div>

      {/* Контент */}
      <div style={{ padding: '20px' }}>
        {children}
      </div>
    </div>
  );
};

export default Layout;