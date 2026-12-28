// חלון דיאלוג משותף, שנפתח מעל הדף (createPortal ל-document.body).
// נסגר ב-Escape, בלחיצה על הרקע ובכפתור X. הפוקוס נשאר בתוך הדיאלוג (Tab / Shift+Tab),
// ובסגירה חוזר לאלמנט שפתח אותו. בזמן שהדיאלוג פתוח, הגלילה של הדף נעולה.
// actions: הכפתורים שבתחתית הדיאלוג.
import React, { useEffect, useId, useRef } from 'react';
import { createPortal } from 'react-dom';
import './Dialog.css';

const FOCUSABLE_SELECTOR = [
  'a[href]',
  'button:not([disabled])',
  'input:not([disabled])',
  'select:not([disabled])',
  'textarea:not([disabled])',
  '[tabindex]:not([tabindex="-1"])',
].join(', ');

const SCROLL_LOCK_CLASS = 'ui-scroll-locked';

function getFocusableElements(container) {
  return Array.from(container.querySelectorAll(FOCUSABLE_SELECTOR)).filter(
    (element) => element.getClientRects().length > 0
  );
}

function Dialog({ open, onClose, title, children, actions, closeOnBackdrop = true }) {
  const titleId = useId();
  const dialogRef = useRef(null);
  const backdropPressRef = useRef(false);

  // onClose נשמר ב-ref, כדי שהאפקט לא ירוץ מחדש (ויזיז את הפוקוס) בכל רינדור של ההורה
  const onCloseRef = useRef(onClose);
  useEffect(() => {
    onCloseRef.current = onClose;
  });

  useEffect(() => {
    if (!open) return undefined;

    const previouslyFocused = document.activeElement;
    const dialog = dialogRef.current;
    document.body.classList.add(SCROLL_LOCK_CLASS);
    dialog?.focus();

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onCloseRef.current?.();
        return;
      }
      if (event.key !== 'Tab' || !dialog) return;

      // מלכודת פוקוס: מהאלמנט האחרון חוזרים לראשון, ולהפך
      const focusable = getFocusableElements(dialog);
      if (focusable.length === 0) {
        event.preventDefault();
        return;
      }
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      const active = document.activeElement;
      const isOutside = !dialog.contains(active);

      if (event.shiftKey && (active === first || active === dialog || isOutside)) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && (active === last || isOutside)) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.classList.remove(SCROLL_LOCK_CLASS);
      if (previouslyFocused instanceof HTMLElement && document.contains(previouslyFocused)) {
        previouslyFocused.focus();
      }
    };
  }, [open]);

  if (!open) return null;

  // סוגרים רק אם הלחיצה התחילה והסתיימה על הרקע (ולא, למשל, בגרירה של בחירת טקסט מתוך הדיאלוג)
  const handleBackdropMouseDown = (event) => {
    backdropPressRef.current = event.target === event.currentTarget;
  };
  const handleBackdropClick = (event) => {
    if (closeOnBackdrop && backdropPressRef.current && event.target === event.currentTarget) {
      onClose?.();
    }
    backdropPressRef.current = false;
  };

  return createPortal(
    <div
      className="ui-dialog-backdrop"
      onMouseDown={handleBackdropMouseDown}
      onClick={handleBackdropClick}
    >
      <div
        ref={dialogRef}
        className="ui-dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        tabIndex={-1}
      >
        <div className="ui-dialog__header">
          <h2 id={titleId} className="ui-dialog__title">
            {title}
          </h2>
          <button type="button" className="ui-dialog__close" aria-label="סגירה" onClick={onClose}>
            <span className="ui-dialog__close-icon" aria-hidden="true" />
          </button>
        </div>

        <div className="ui-dialog__body">{children}</div>

        {actions && <div className="ui-dialog__actions">{actions}</div>}
      </div>
    </div>,
    document.body
  );
}

export default Dialog;
