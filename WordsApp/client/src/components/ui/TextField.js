// שדה טקסט משותף: תווית, שדה, הסבר (hint) והודעת שגיאה (error).
// ה-id נוצר אוטומטית, ו-aria-describedby מחבר את ההסבר ואת השגיאה לשדה.
// כל prop נוסף (value, onChange, autoComplete...) עובר ישירות ל-input.
import React, { useId } from 'react';
import './TextField.css';

function TextField({
  label,
  hint,
  error,
  required = false,
  type = 'text',
  id,
  className = '',
  'aria-describedby': describedBy,
  ...inputProps
}) {
  const generatedId = useId();
  const inputId = id || generatedId;
  const hintId = `${inputId}-hint`;
  const errorId = `${inputId}-error`;

  const describedByIds =
    [describedBy, hint && hintId, error && errorId].filter(Boolean).join(' ') || undefined;

  return (
    <div className={`ui-text-field ${error ? 'ui-text-field--error' : ''} ${className}`.trim()}>
      <label className="ui-text-field__label" htmlFor={inputId}>
        {label}
        {required && (
          <>
            <span className="ui-text-field__required" aria-hidden="true">
              *
            </span>
            <span className="visually-hidden"> (שדה חובה)</span>
          </>
        )}
      </label>

      <input
        id={inputId}
        type={type}
        className="ui-text-field__input"
        required={required}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedByIds}
        {...inputProps}
      />

      {hint && (
        <p id={hintId} className="ui-text-field__hint">
          {hint}
        </p>
      )}
      {error && (
        <p id={errorId} className="ui-text-field__error">
          {error}
        </p>
      )}
    </div>
  );
}

export default TextField;
