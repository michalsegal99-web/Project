// עיגול טעינה מסתובב, ב-CSS בלבד.
// size: sm או md (ברירת מחדל). label: הטקסט לקוראי מסך (ברירת מחדל "טוען...").
// decorative: כשהמצב כבר מוכרז במקום אחר (למשל aria-busy בכפתור), העיגול מוסתר מקוראי מסך.
import React from 'react';
import './Spinner.css';

function Spinner({ size = 'md', label = 'טוען...', decorative = false, className = '' }) {
  const circle = (
    <span className={`ui-spinner ui-spinner--${size} ${className}`.trim()} aria-hidden="true" />
  );

  if (decorative) return circle;

  return (
    <span className="ui-spinner-wrapper" role="status">
      {circle}
      <span className="visually-hidden">{label}</span>
    </span>
  );
}

export default Spinner;
