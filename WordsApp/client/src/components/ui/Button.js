// כפתור משותף בסגנון "מקש": משטח שטוח עם מדף כהה בתחתית, שיורד בלחיצה.
// variant: primary (ברירת מחדל), accent (רק לפעולה המרכזית במסך), secondary, ghost.
// loading: מציג Spinner, מבטל לחיצות ומסמן aria-busy. הטקסט נשאר (שקוף) כדי שהרוחב לא יקפוץ.
import React from 'react';
import Spinner from './Spinner';
import './Button.css';

function Button({
  variant = 'primary',
  size = 'md',
  fullWidth = false,
  loading = false,
  disabled = false,
  type = 'button',
  className = '',
  onClick,
  children,
  ...rest
}) {
  const classes = [
    'ui-button',
    `ui-button--${variant}`,
    size === 'sm' && 'ui-button--sm',
    fullWidth && 'ui-button--full-width',
    loading && 'ui-button--loading',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  // בזמן טעינה הכפתור נשאר בר-פוקוס (aria-disabled ולא disabled), אבל לחיצה לא עושה כלום
  const handleClick = (event) => {
    if (loading) {
      event.preventDefault();
      return;
    }
    if (onClick) onClick(event);
  };

  return (
    <button
      type={type}
      className={classes}
      disabled={disabled}
      aria-disabled={loading || undefined}
      aria-busy={loading || undefined}
      onClick={handleClick}
      {...rest}
    >
      <span className="ui-button__label">{children}</span>
      {loading && (
        <span className="ui-button__spinner">
          <Spinner size="sm" decorative />
        </span>
      )}
    </button>
  );
}

export default Button;
