// מצב שגיאה לאזור שהטעינה שלו נכשלה: Alert מסוג error עם כפתור "נסו שוב".
// title: כותרת (ברירת מחדל "משהו השתבש"). children: פירוט השגיאה.
// onRetry: מה קורה בלחיצה על "נסו שוב". בלי onRetry הכפתור לא מוצג.
import React from 'react';
import Alert from './Alert';
import Button from './Button';
import './ErrorState.css';

function ErrorState({
  title = 'משהו השתבש',
  onRetry,
  retryLabel = 'נסו שוב',
  className = '',
  children,
}) {
  return (
    <Alert
      variant="error"
      title={title}
      className={`ui-error-state ${className}`.trim()}
      action={
        onRetry && (
          <Button variant="secondary" size="sm" onClick={onRetry}>
            {retryLabel}
          </Button>
        )
      }
    >
      {children}
    </Alert>
  );
}

export default ErrorState;
