// המסגרת של כל דפי האתר: קישור "דילוג לתוכן", ה-Header, ואזור התוכן הראשי.
// משמש כ-layout route ב-App.js: הדף הנוכחי מוצג במקום <Outlet />.
import React from 'react';
import { Outlet } from 'react-router-dom';
import Header from './Header';
import './layout.css';

function AppLayout() {
  return (
    <div className="app-layout">
      <a className="skip-link" href="#main-content">
        דילוג לתוכן
      </a>
      <Header />
      {/* tabIndex={-1} מאפשר לקישור הדילוג להעביר את הפוקוס לאזור התוכן */}
      <main id="main-content" className="app-main" tabIndex={-1}>
        <Outlet />
      </main>
    </div>
  );
}

export default AppLayout;
