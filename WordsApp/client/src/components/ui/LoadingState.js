// מצב טעינה לאזור שמחכה לנתונים: Spinner וטקסט, ממורכזים.
// label: הטקסט שמוצג (ברירת מחדל "טוען..."). האזור כולו מוכרז לקוראי מסך פעם אחת.
import React from 'react';
import Spinner from './Spinner';
import './LoadingState.css';

function LoadingState({ label = 'טוען...', className = '' }) {
  return (
    <div className={`ui-loading-state ${className}`.trim()} role="status">
      <Spinner decorative />
      <p className="ui-loading-state__label">{label}</p>
    </div>
  );
}

export default LoadingState;
