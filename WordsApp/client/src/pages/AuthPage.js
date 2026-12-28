import React, { useState } from 'react';
import { apiRequest } from '../services/api';
import styles from '../styles/demoStyles';
import { Alert, Button, TextField } from '../components/ui';

// מסך כניסה / הרשמה (דוגמה מתבנית הבסיס)
function AuthPage({ onLogin }) {
  const [mode, setMode] = useState('login'); // 'login' או 'register'
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');
  const [isError, setIsError] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async () => {
    if (!email || !password) {
      setMessage('נא למלא מייל וסיסמה');
      setIsError(true);
      return;
    }

    const endpoint = mode === 'login' ? '/api/login' : '/api/register';

    setIsLoading(true);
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
    } finally {
      setIsLoading(false);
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

        <TextField
          label="כתובת מייל"
          type="email"
          autoComplete="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <TextField
          label="סיסמה"
          type="password"
          autoComplete={mode === 'login' ? 'current-password' : 'new-password'}
          required
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <Button fullWidth loading={isLoading} onClick={handleSubmit}>
          {mode === 'login' ? 'כניסה' : 'הרשמה'}
        </Button>

        {message && <Alert variant={isError ? 'error' : 'success'}>{message}</Alert>}

        <p style={{ textAlign: 'center', marginTop: 16, color: 'var(--color-ink-muted)' }}>
          {mode === 'login' ? 'אין לך חשבון? ' : 'כבר רשום? '}
          <Button variant="ghost" size="sm" onClick={toggleMode}>
            {mode === 'login' ? 'הירשם כאן' : 'כנס כאן'}
          </Button>
        </p>
      </div>
    </div>
  );
}

export default AuthPage;
