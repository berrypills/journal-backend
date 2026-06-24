import React, { useState } from 'react';

const Login = ({ onLogin }: { onLogin: (token: string, userId: number) => void }) => {
  const [email, setEmail] = useState('student@mail.com');
  const [password, setPassword] = useState('student123');
  const [loading, setLoading] = useState(false);

  const handleLogin = async () => {
    setLoading(true);
    try {
      const res = await fetch('http://localhost:3000/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();

      if (data.token) {
  localStorage.setItem('token', data.token);
  localStorage.setItem('userId', String(data.user.id)); // ← ДОБАВЬ ЭТО
  onLogin(data.token, data.user.id);
} else {
        alert(data.error || 'Ошибка входа');
      }
    } catch (error) {
      alert('Ошибка соединения с сервером');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ maxWidth: 400, margin: '50px auto', padding: 30, border: '1px solid #ddd', borderRadius: 8 }}>
      <h2 style={{ marginBottom: 20 }}>🔐 Вход в систему</h2>

      <div style={{ marginBottom: 15 }}>
        <label style={{ display: 'block', marginBottom: 5 }}>Email</label>
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          style={{ width: '100%', padding: 10, border: '1px solid #ccc', borderRadius: 4 }}
          placeholder="student@mail.com"
        />
      </div>

      <div style={{ marginBottom: 20 }}>
        <label style={{ display: 'block', marginBottom: 5 }}>Пароль</label>
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          style={{ width: '100%', padding: 10, border: '1px solid #ccc', borderRadius: 4 }}
          placeholder="student123"
        />
      </div>

      <button
        onClick={handleLogin}
        disabled={loading}
        style={{
          width: '100%',
          padding: 12,
          background: loading ? '#999' : '#007bff',
          color: '#fff',
          border: 'none',
          borderRadius: 4,
          cursor: loading ? 'default' : 'pointer',
        }}
      >
        {loading ? 'Вход...' : 'Войти'}
      </button>

      <p style={{ marginTop: 20, fontSize: 14, color: '#666' }}>
        Тестовый студент: student@mail.com / student123
      </p>
    </div>
  );
};

export default Login;