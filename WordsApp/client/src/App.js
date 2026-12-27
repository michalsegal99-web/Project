import React, { useState } from 'react';
import { Routes, Route } from 'react-router-dom';
import AuthPage from './pages/AuthPage';
import WelcomePage from './pages/WelcomePage';
import HelloPage from './pages/HelloPage';
import AppLayout from './components/layout/AppLayout';

// רכיב השורש: מחזיק את המשתמש המחובר ומגדיר את הדפים לפי הכתובת.
// כל הדפים נמצאים בתוך AppLayout (Header ואזור תוכן), ומוצגים במקום ה-<Outlet /> שלו.
function App() {
  const [loggedInUser, setLoggedInUser] = useState(null);

  return (
    <Routes>
      <Route element={<AppLayout />}>
        <Route
          path="/"
          element={
            loggedInUser ? (
              <WelcomePage user={loggedInUser} onLogout={() => setLoggedInUser(null)} />
            ) : (
              <AuthPage onLogin={setLoggedInUser} />
            )
          }
        />
        <Route path="/hello" element={<HelloPage user={loggedInUser} />} />
      </Route>
    </Routes>
  );
}

export default App;
