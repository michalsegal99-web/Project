// הודעה בתוך הדף: שגיאה, הצלחה, מידע או אזהרה.
// variant: info (ברירת מחדל), success, warning, error. שגיאה מוכרזת מיד (role="alert"), השאר ב-role="status".
// title: כותרת אופציונלית. action: פעולה אופציונלית בצד ההודעה, למשל כפתור "נסו שוב".
// בצד ההתחלה מוצג ריבוע עם סמל הסוג. הסמל דקורטיבי בלבד (aria-hidden).
import React from 'react';
import './Alert.css';

const ICONS = {
  error: '×',
  success: '✓',
  warning: '!',
  info: 'i',
};

function Alert({ variant = 'info', title, action, className = '', children }) {
  return (
    <div
      className={`ui-alert ui-alert--${variant} ${className}`.trim()}
      role={variant === 'error' ? 'alert' : 'status'}
    >
      <span className="ui-alert__icon" aria-hidden="true">
        {ICONS[variant] || ICONS.info}
      </span>
      <div className="ui-alert__content">
        {title && <p className="ui-alert__title">{title}</p>}
        {children && <div className="ui-alert__message">{children}</div>}
      </div>
      {action && <div className="ui-alert__action">{action}</div>}
    </div>
  );
}

export default Alert;
