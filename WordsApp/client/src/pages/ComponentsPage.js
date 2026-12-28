// דף תצוגת הרכיבים המשותפים (/components), לפיתוח בלבד.
// מציג כל רכיב מ-components/ui בכל המצבים שלו, כדי לבדוק עיצוב ונגישות במקום אחד.
import React, { useEffect, useRef, useState } from 'react';
import {
  Alert,
  Button,
  Dialog,
  ErrorState,
  LoadingState,
  Spinner,
  TextField,
} from '../components/ui';
import './ComponentsPage.css';

const RETRY_DEMO_DELAY = 1500;

function DemoSection({ title, children }) {
  return (
    <section className="components-page__section">
      <h2 className="components-page__section-title">{title}</h2>
      {children}
    </section>
  );
}

function ComponentsPage() {
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [isRetrying, setIsRetrying] = useState(false);
  const [name, setName] = useState('');
  const timersRef = useRef([]);

  // ניקוי הטיימרים של ההדגמות אם עוזבים את הדף באמצע
  useEffect(() => {
    const timers = timersRef.current;
    return () => timers.forEach(clearTimeout);
  }, []);

  const runLater = (callback) => {
    timersRef.current.push(setTimeout(callback, RETRY_DEMO_DELAY));
  };

  const handleSave = () => {
    setIsSaving(true);
    runLater(() => setIsSaving(false));
  };

  const handleRetry = () => {
    setIsRetrying(true);
    runLater(() => setIsRetrying(false));
  };

  return (
    <div className="components-page">
      <header className="components-page__intro">
        <h1 className="wave-underline">רכיבים משותפים</h1>
        <p className="components-page__lead">
          כל הרכיבים מ-components/ui בכל המצבים. הדף מוצג רק בסביבת פיתוח.
        </p>
      </header>

      <DemoSection title="Button – סוגים">
        <div className="components-page__row">
          <Button>primary</Button>
          <Button variant="accent">accent</Button>
          <Button variant="secondary">secondary</Button>
          <Button variant="ghost">ghost</Button>
        </div>
      </DemoSection>

      <DemoSection title="Button – גודל קטן">
        <div className="components-page__row">
          <Button size="sm">primary</Button>
          <Button size="sm" variant="accent">
            accent
          </Button>
          <Button size="sm" variant="secondary">
            secondary
          </Button>
          <Button size="sm" variant="ghost">
            ghost
          </Button>
        </div>
      </DemoSection>

      <DemoSection title="Button – מצבים">
        <div className="components-page__row">
          <Button loading>שומר</Button>
          <Button variant="secondary" loading>
            שומר
          </Button>
          <Button disabled>לא זמין</Button>
          <Button variant="secondary" disabled>
            לא זמין
          </Button>
          <Button variant="accent" loading={isSaving} onClick={handleSave}>
            לחצו לטעינה
          </Button>
        </div>
        <div className="components-page__stack">
          <Button fullWidth>fullWidth</Button>
        </div>
      </DemoSection>

      <DemoSection title="TextField">
        <div className="components-page__fields">
          <TextField label="שם המטופל" value={name} onChange={(e) => setName(e.target.value)} />
          <TextField label="גיל" type="number" hint="מספר שלם, בשנים" />
          <TextField label="כתובת מייל" type="email" required />
          <TextField
            label="מספר טלפון"
            type="tel"
            defaultValue="05"
            error="מספר הטלפון קצר מדי"
            hint="10 ספרות, בלי מקפים"
          />
          <TextField label="שדה לא זמין" disabled defaultValue="לא ניתן לעריכה" />
        </div>
      </DemoSection>

      <DemoSection title="Dialog">
        <div className="components-page__row">
          <Button variant="secondary" onClick={() => setIsDialogOpen(true)}>
            פתיחת דיאלוג לדוגמה
          </Button>
        </div>
        <Dialog
          open={isDialogOpen}
          onClose={() => setIsDialogOpen(false)}
          title="שמירת התרגול"
          actions={
            <>
              <Button variant="secondary" onClick={() => setIsDialogOpen(false)}>
                ביטול
              </Button>
              <Button onClick={() => setIsDialogOpen(false)}>שמירה</Button>
            </>
          }
        >
          <p>התרגול יישמר ברשימת התרגולים של המטופל. אפשר לערוך אותו גם אחר כך.</p>
          <TextField label="שם התרגול" hint="למשל: צליל ר׳ בתחילת מילה" />
        </Dialog>
      </DemoSection>

      <DemoSection title="Spinner">
        <div className="components-page__row">
          <Spinner size="sm" />
          <Spinner />
        </div>
      </DemoSection>

      <DemoSection title="LoadingState">
        <LoadingState />
        <LoadingState label="טוענים את ההקלטות..." />
      </DemoSection>

      <DemoSection title="Alert">
        <div className="components-page__stack">
          <Alert variant="info" title="לידיעתך">
            ההקלטה נשמרת אוטומטית בסוף כל תרגיל.
          </Alert>
          <Alert variant="success" title="נשמר">
            התרגול נוסף לרשימה.
          </Alert>
          <Alert variant="warning">המיקרופון לא זוהה. בדקו שהוא מחובר.</Alert>
          <Alert
            variant="error"
            title="השליחה נכשלה"
            action={
              <Button variant="secondary" size="sm">
                שליחה מחדש
              </Button>
            }
          >
            לא ניתן להתחבר לשרת.
          </Alert>
        </div>
      </DemoSection>

      <DemoSection title="ErrorState">
        {isRetrying ? (
          <LoadingState label="מנסים שוב..." />
        ) : (
          <ErrorState title="לא הצלחנו לטעון את הנתונים" onRetry={handleRetry}>
            לא ניתן להתחבר לשרת.
          </ErrorState>
        )}
      </DemoSection>
    </div>
  );
}

export default ComponentsPage;
