import React, { useState } from 'react';
import { apiRequest } from '../services/api';
import styles from '../styles/demoStyles';

// מסך כניסה / הרשמה (דוגמה מתבנית הבסיס)
function AuthPage({ onLogin }) {
  const [mode, setMode] = useState('login'); // 'login' או 'register'
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');
  const [isError, setIsError] = useState(false);

  const handleSubmit = async () => {
    if (!email || !password) {
      setMessage('נא למלא מייל וסיסמה');
      setIsError(true);
      return;
    }

    const endpoint = mode === 'login' ? '/api/login' : '/api/register';

    try {
      const data = await apiRequest(endpoint, { method: 'POST', body: { email, password } });
      setMessage(data.message);
      setIsError(false);
      if (mode === 'login') {
        onLogin(email);
      }
    } catch (err) {
      setMessage(err.message);
      setIsError(true);
    }
  };

  const toggleMode = () => {
    setMode(mode === 'login' ? 'register' : 'login');
    setMessage('');
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h1 className="wave-underline" style={styles.title}>
          {mode === 'login' ? '🔐 כניסה' : '📝 הרשמה'}
        </h1>

        <input
          style={styles.input}
          type="email"
          placeholder="כתובת מייל"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          style={styles.input}
          type="password"
          placeholder="סיסמה"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button style={styles.button} onClick={handleSubmit}>
          {mode === 'login' ? 'כניסה' : 'הרשמה'}
        </button>

        {message && (
          <p
            style={{
              color: isError ? 'var(--color-error)' : 'var(--color-success)',
              textAlign: 'center',
              marginTop: 12,
            }}
          >
            {message}
          </p>
        )}

        <p style={{ textAlign: 'center', marginTop: 16, color: 'var(--color-ink-muted)' }}>
          {mode === 'login' ? 'אין לך חשבון? ' : 'כבר רשום? '}
          <button
            type="button"
            onClick={toggleMode}
            style={{
              background: 'none',
              border: 'none',
              padding: 0,
              color: 'var(--color-primary)',
              cursor: 'pointer',
              textDecoration: 'underline',
              fontSize: 'inherit',
            }}
          >
            {mode === 'login' ? 'הירשם כאן' : 'כנס כאן'}
          </button>
        </p>
      </div>
    </div>
  );
}

export default AuthPage;
