import React, { useState } from 'react';
import { Routes, Route } from 'react-router-dom';
import AuthPage from './pages/AuthPage';
import WelcomePage from './pages/WelcomePage';
import HelloPage from './pages/HelloPage';

// רכיב השורש: מחזיק את המשתמש המחובר ומגדיר את הדפים לפי הכתובת
function App() {
  const [loggedInUser, setLoggedInUser] = useState(null);

  return (
    <Routes>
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
    </Routes>
  );
}

export default App;
