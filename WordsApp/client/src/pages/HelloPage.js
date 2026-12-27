import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { apiRequest } from '../services/api';
import styles from '../styles/demoStyles';

// דף hello: מבקש מהשרת את /api/hello/{name} ומציג את התשובה
function HelloPage({ user }) {
  const [hello, setHello] = useState(null);
  const [error, setError] = useState('');

  // רץ בכל פעם ש-user משתנה
  useEffect(() => {
    if (!user) return;
    apiRequest(`/api/hello/${encodeURIComponent(user)}`)
      .then((data) => setHello(data))
      .catch((err) => setError(err.message));
  }, [user]);

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h1 className="wave-underline" style={styles.title}>
          👋 Hello
        </h1>

        {!user && <p style={{ textAlign: 'center' }}>צריך להתחבר קודם</p>}
        {error && <p style={{ textAlign: 'center', color: 'var(--color-error)' }}>{error}</p>}
        {hello && (
          <p style={{ textAlign: 'center' }}>
            {hello.message}, {hello.name}
          </p>
        )}

        <Link to="/" style={styles.link}>
          חזרה לדף הבית
        </Link>
      </div>
    </div>
  );
}

export default HelloPage;
