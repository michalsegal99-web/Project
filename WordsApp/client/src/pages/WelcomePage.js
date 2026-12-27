import React from 'react';
import { Link } from 'react-router-dom';
import styles from '../styles/demoStyles';

// מסך ברוך הבא, למשתמש מחובר
function WelcomePage({ user, onLogout }) {
  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h1 className="wave-underline" style={styles.title}>
          ✅ ברוך הבא!
        </h1>
        <div style={styles.tagWrapper}>
          <span style={styles.tag}>{user}</span>
        </div>
        <Link to="/hello" style={styles.link}>
          לדף hello
        </Link>
        <button style={styles.button} onClick={onLogout}>
          התנתק
        </button>
      </div>
    </div>
  );
}

export default WelcomePage;
