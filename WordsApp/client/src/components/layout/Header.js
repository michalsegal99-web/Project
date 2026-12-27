// הפס העליון של האתר: לוגו (מימין), ניווט ראשי (משמאל), וכפתור תפריט למסכים צרים.
// הקישורים נקראים מ-config/navigation.js. במובייל הניווט נפתח כפאנל מתחת ל-Header,
// ונסגר כשבוחרים קישור, כשלוחצים Escape או כשהמסך מתרחב מעבר ל-768px.
import React, { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { APP_NAME } from '../../config';
import navigation from '../../config/navigation';

// חייב להתאים לנקודת השבירה שב-layout.css (הניווט בשורה מעל 768px)
const DESKTOP_QUERY = '(min-width: 769px)';
const NAV_ID = 'main-navigation';

function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const toggleRef = useRef(null);
  const location = useLocation();

  const closeMenu = () => setIsMenuOpen(false);

  // סגירה במעבר לדף אחר (גם בבחירת קישור מהפאנל)
  useEffect(() => {
    setIsMenuOpen(false);
  }, [location.pathname]);

  // סגירה ב-Escape, והחזרת הפוקוס לכפתור התפריט
  useEffect(() => {
    if (!isMenuOpen) return undefined;
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setIsMenuOpen(false);
        toggleRef.current?.focus();
      }
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [isMenuOpen]);

  // סגירה כשהמסך מתרחב לתצוגת מחשב
  useEffect(() => {
    const desktop = window.matchMedia(DESKTOP_QUERY);
    const handleChange = (event) => {
      if (event.matches) setIsMenuOpen(false);
    };
    desktop.addEventListener('change', handleChange);
    return () => desktop.removeEventListener('change', handleChange);
  }, []);

  return (
    <header className="app-header">
      <div className="app-header__inner">
        <Link to="/" className="app-header__brand">
          <span className="app-header__logo" aria-hidden="true">
            <span className="app-header__logo-bar" />
            <span className="app-header__logo-bar" />
            <span className="app-header__logo-bar" />
          </span>
          <span className="app-header__brand-name">{APP_NAME}</span>
        </Link>

        <button
          ref={toggleRef}
          type="button"
          className="app-header__menu-toggle"
          aria-expanded={isMenuOpen}
          aria-controls={NAV_ID}
          aria-label="פתיחת תפריט"
          onClick={() => setIsMenuOpen((open) => !open)}
        >
          <span className="app-header__menu-icon" aria-hidden="true" />
        </button>

        <nav
          id={NAV_ID}
          className={`app-header__nav${isMenuOpen ? ' app-header__nav--open' : ''}`}
          aria-label="ניווט ראשי"
        >
          <ul className="app-header__nav-list">
            {navigation.map((item) => (
              <li key={item.to}>
                <NavLink
                  to={item.to}
                  end={item.to === '/'}
                  className={({ isActive }) =>
                    `app-header__nav-link${isActive ? ' app-header__nav-link--active' : ''}`
                  }
                  onClick={closeMenu}
                >
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}

export default Header;
