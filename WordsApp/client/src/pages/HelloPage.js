import React, { useCallback, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { apiRequest } from '../services/api';
import styles from '../styles/demoStyles';
import { ErrorState, LoadingState } from '../components/ui';

// דף hello: מבקש מהשרת את /api/hello/{name} ומציג את התשובה
function HelloPage({ user }) {
  const [hello, setHello] = useState(null);
  const [error, setError] = useState('');

  // הבקשה לשרת. משמשת גם לטעינה הראשונה וגם לכפתור "נסו שוב"
  const loadHello = useCallback(() => {
    if (!user) return;
    setError('');
    apiRequest(`/api/hello/${encodeURIComponent(user)}`)
      .then((data) => setHello(data))
      .catch((err) => setError(err.message));
  }, [user]);

  // רץ בכל פעם ש-user משתנה
  useEffect(() => {
    loadHello();
  }, [loadHello]);

  const isLoading = Boolean(user) && !hello && !error;

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h1 className="wave-underline" style={styles.title}>
          👋 Hello
        </h1>

        {!user && <p style={{ textAlign: 'center' }}>צריך להתחבר קודם</p>}
        {isLoading && <LoadingState />}
        {error && (
          <ErrorState title="לא הצלחנו לטעון את ההודעה" onRetry={loadHello}>
            {error}
          </ErrorState>
        )}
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
