# הנחיות עיצוב – SpeechCare AI

מסמך זה מגדיר את שפת העיצוב הבסיסית של הלקוח (WordsApp/client): צבעים, גופנים, מרווחים וצורה.
כל הערכים מוגדרים כמשתני CSS בקובץ `client/src/styles/theme.css`. אין לכתוב צבעים או מידות קבועים בקוד – תמיד להשתמש במשתנה.

---

## 1. הקונספט: "מחברת של קלינאית"

נייר חם, דיו כהה, וצבעים של כלי כתיבה: עט פטרול, עיפרון אדמה, מרקר חרדל.

למה דווקא זה:

- **מוכר ומרגיע** – המחברת היא כלי העבודה היומיומי של הקלינאית, והמטופל מכיר אותה מהטיפול עצמו.
- **מקצועי וידידותי בו בזמן** – הדיו הכהה והגבולות הנקיים משדרים רצינות; הצבעים החמים מונעים תחושה קלינית וקרה.
- **ייחודי** – לא נראה כמו תבנית גנרית או כמו ממשק "בסגנון AI". אין סגול, אין הדרגות, אין זוהר.
- **קריא** – רקע חם ולא לבן בוהק מפחית עייפות בקריאה ממושכת, וכל הצירופים עומדים ב-WCAG AA.

---

## 2. צבעים

| משתנה                    | ערך       | מתי משתמשים                                                  |
| ------------------------ | --------- | ------------------------------------------------------------ |
| `--color-paper`          | `#FBF7F0` | רקע הדף, רקע שדות קלט                                        |
| `--color-surface`        | `#FFFFFF` | כרטיסים ומשטחים מוגבהים                                      |
| `--color-ink`            | `#1E2A32` | טקסט ראשי, כותרות                                            |
| `--color-ink-muted`      | `#5B6770` | טקסט משני, תיאורים, תוויות עזר                               |
| `--color-line`           | `#E6DDCF` | גבולות כרטיסים, קווי הפרדה, "מדף" הכרטיס                     |
| `--color-line-strong`    | `#D9CFBF` | גבול של שדות קלט                                             |
| `--color-primary`        | `#0E6B63` | ירוק פטרול – פעולות רגילות, קישורים                          |
| `--color-primary-hover`  | `#0C5E57` | primary במצב hover                                           |
| `--color-primary-ledge`  | `#0A524C` | המדף שבתחתית כפתור primary                                   |
| `--color-primary-soft`   | `#E2F0EC` | נקודות רקע המחברת, רקע עדין בגוון פטרול                      |
| `--color-accent`         | `#C8502E` | אדמה כתומה – **הפעולה המרכזית במסך בלבד**, קו הגל            |
| `--color-accent-hover`   | `#B54728` | accent במצב hover                                            |
| `--color-accent-ledge`   | `#8F3820` | המדף שבתחתית כפתור accent                                    |
| `--color-accent-soft`    | `#FBE6DD` | רקע עדין בגוון אדמה                                          |
| `--color-celebrate`      | `#F2B23A` | חרדל – **הצלחות בתרגול, נקודות, ומסגרת פוקוס בלבד**          |
| `--color-celebrate-soft` | `#FCEFD3` | רקע עדין להודעת הצלחה בתרגול / תג נקודות                     |
| `--color-celebrate-ink`  | `#7A5300` | טקסט על רקע celebrate-soft                                   |
| `--color-success`        | `#2F7D46` | הצלחה כללית (נשמר, נשלח)                                     |
| `--color-success-soft`   | `#E6F2E9` | רקע הודעת הצלחה                                              |
| `--color-error`          | `#B3261E` | שגיאה, שדה לא תקין                                           |
| `--color-error-soft`     | `#FBE9E7` | רקע הודעת שגיאה                                              |
| `--color-warning`        | `#8A5A00` | אזהרה                                                        |
| `--color-warning-soft`   | `#FCEFD3` | רקע הודעת אזהרה                                              |
| `--color-on-dark`        | `#FFFFFF` | טקסט על רקע primary, accent, success או error                |

### חוקי שימוש

- **accent** – רק לפעולה מרכזית **אחת** בכל מסך (למשל "התחל הקלטה"). כל שאר הפעולות ב-primary או secondary.
- **celebrate** – רק להצלחות, לנקודות ולפוקוס. לא לקישוטים, לא לכותרות ולא לכפתורים רגילים.
- טקסט לבן מופיע רק על primary, accent, success או error, דרך `--color-on-dark`.

### ניגודיות (WCAG AA)

| צירוף                 | יחס ניגודיות | עומד ב-AA          |
| --------------------- | ------------ | ------------------ |
| ink על paper          | 13.7:1       | כן                 |
| primary על לבן        | 6.4:1        | כן                 |
| accent על לבן         | 4.5:1        | כן (על הגבול)      |
| ink על celebrate      | 7.8:1        | כן                 |
| ink-muted על paper    | 5.4:1        | כן                 |

> accent על לבן עומד בדיוק בסף של 4.5:1, ולכן טקסט לבן על accent צריך להיות בגודל `--text-base` ומעלה. אין להבהיר את הצבע.
> על רקע celebrate תמיד כותבים ב-ink, לעולם לא בלבן.

---

## 3. טיפוגרפיה

| משתנה            | ערך                                         | שימוש                        |
| ---------------- | ------------------------------------------- | ---------------------------- |
| `--font-heading` | `'Secular One', 'Rubik', Arial, sans-serif` | כותרות בלבד, **משקל 400 בלבד** |
| `--font-body`    | `'Rubik', Arial, sans-serif`                | כל שאר הטקסט                 |

**משקלי Rubik:** 400 (טקסט רגיל), 500 (כפתורים, תוויות), 700 (הדגשה).
הגופנים נטענים מ-Google Fonts ב-`client/public/index.html` עם `display=swap`.

### סולם גדלים

| משתנה         | ערך        | בפיקסלים | שימוש מומלץ              |
| ------------- | ---------- | -------- | ------------------------ |
| `--text-xs`   | 0.8125rem  | 13px     | הערות שוליים, תגים       |
| `--text-sm`   | 0.875rem   | 14px     | תוויות, טקסט משני        |
| `--text-base` | 1rem       | 16px     | טקסט גוף, כפתורים, קלט   |
| `--text-lg`   | 1.125rem   | 18px     | טקסט מודגש, h4           |
| `--text-xl`   | 1.375rem   | 22px     | h3                       |
| `--text-2xl`  | 1.75rem    | 28px     | h2                       |
| `--text-3xl`  | 2.25rem    | 36px     | h1, כותרת מסך            |

**גובה שורה:** טקסט גוף `--leading-body: 1.7`; כותרות `--leading-heading: 1.25`.

---

## 4. מרווחים

סולם על בסיס 4px. משתמשים רק בערכים האלה ל-padding, margin ו-gap.

| משתנה       | ערך  |
| ----------- | ---- |
| `--space-1` | 4px  |
| `--space-2` | 8px  |
| `--space-3` | 12px |
| `--space-4` | 16px |
| `--space-5` | 24px |
| `--space-6` | 32px |
| `--space-7` | 48px |
| `--space-8` | 64px |

### צורה

| משתנה              | ערך                         | שימוש                                  |
| ------------------ | --------------------------- | -------------------------------------- |
| `--radius-sm`      | 6px                         | תגים, אלמנטים קטנים                    |
| `--radius-md`      | 10px                        | כפתורים, שדות קלט                      |
| `--radius-lg`      | 16px                        | כרטיסים                                |
| `--ledge`          | 3px                         | גובה המדף של כפתור                     |
| `--shadow-card`    | `0 3px 0 var(--color-line)` | "מדף" שטוח מתחת לכרטיס, בלי טשטוש      |
| `--press-duration` | 80ms                        | משך מעבר הלחיצה בכפתור                 |

### נקודות שבירה

480px (טלפון), 768px (טאבלט), 1024px (מחשב).
אי אפשר להשתמש במשתני CSS בתוך media queries, ולכן הערכים כתובים ישירות – רק אלה.

---

## 5. מפרט כפתורים (לשימוש במשימה 397)

הכפתורים נראים כמו **מקשים**: משטח שטוח עם "מדף" כהה בתחתית, שיורד בלחיצה.

| סוג       | רקע                      | טקסט               | גבול                                                            |
| --------- | ------------------------ | ------------------ | --------------------------------------------------------------- |
| primary   | `--color-primary`        | `--color-on-dark`  | בלי גבול; `border-bottom: var(--ledge) solid var(--color-primary-ledge)` |
| accent    | `--color-accent`         | `--color-on-dark`  | בלי גבול; `border-bottom: var(--ledge) solid var(--color-accent-ledge)`  |
| secondary | `--color-surface` (לבן)  | `--color-ink`      | `2px solid var(--color-ink)`, וגבול תחתון `4px`                 |

**משותף לכל הסוגים:**

- פינות: `--radius-md`.
- ריווח פנימי: `10px 20px`.
- גופן: `--font-body`, משקל 500, גודל `--text-base`.
- **hover:** צבע ה-hover המתאים (`--color-primary-hover` / `--color-accent-hover`).
- **לחיצה (active):** `transform: translateY(2px)`, והמדף יורד ל-1px. מעבר במשך `--press-duration`.
- **פוקוס:** מסגרת חרדל (ראו סעיף 6).

**אסור:** gradient, glow, צורת גלולה (`border-radius` גדול מ-`--radius-md`), צל מטושטש.

```css
.btn-primary {
  padding: 10px 20px;
  background: var(--color-primary);
  color: var(--color-on-dark);
  border: none;
  border-bottom: var(--ledge) solid var(--color-primary-ledge);
  border-radius: var(--radius-md);
  font-family: var(--font-body);
  font-weight: 500;
  transition: transform var(--press-duration), border-bottom-width var(--press-duration);
}
.btn-primary:hover {
  background: var(--color-primary-hover);
}
.btn-primary:active {
  transform: translateY(2px);
  border-bottom-width: 1px;
}
```

---

## 6. פוקוס

כל רכיב שאפשר להגיע אליו במקלדת מקבל מסגרת חרדל ב-`:focus-visible`:

```css
:focus-visible {
  outline: var(--focus-ring); /* 3px solid var(--color-celebrate) */
  outline-offset: var(--focus-offset); /* 2px */
}
```

הכלל מוגדר גלובלית ב-`theme.css`. אסור לבטל אותו (`outline: none`) בלי תחליף שווה ערך.

---

## 7. קו הגל

המחלקה `.wave-underline` מוסיפה קו גל דק בצבע accent מתחת לטקסט, כמו קו שמסמנים בעט במחברת.

- **רק מתחת לכותרות ראשיות** (h1 של המסך). הקו ברוחב הטקסט וממורכז מתחתיו; בתוך מיכל flex צריך `align-self: center` בכותרת. לא מתחת לקישורים, לא מתחת לטקסט רגיל, ולא יותר מפעם אחת במסך.
- ממומש כ-SVG מוטמע (data URI), בלי תמונות חיצוניות.

```jsx
<h1 className="wave-underline">התרגולים שלי</h1>
```

---

## 8. שימוש במשתנים – דוגמה

ב-CSS:

```css
.patient-card {
  background: var(--color-surface);
  border: 1px solid var(--color-line);
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow-card);
  padding: var(--space-5);
  color: var(--color-ink);
}
```

בסגנון inline של React:

```jsx
<p style={{ color: 'var(--color-ink-muted)', fontSize: 'var(--text-sm)' }}>עודכן היום</p>
```

---

## 9. רקע המחברת ופס הלשונית

### רקע המחברת

רשת נקודות דקה, כמו בדף של מחברת נקודות. מוגדרת על `body` ב-`theme.css` בלבד, כך שהנקודות רציפות בכל הדף, גם מתחת ל-Header ובתוך אזור התוכן.

```css
background-color: var(--color-paper);
background-image: radial-gradient(var(--color-primary-soft) 1.5px, transparent 1.5px);
background-size: 22px 22px;
```

- הרקע מתחת לנקודות הוא תמיד `--color-paper`.
- הנקודות רק ב-`--color-primary-soft`, כדי שיישארו עדינות ולא יפריעו לקריאה. לא משנים את הגודל או את הצבע.
- כרטיסים (`--color-surface`) מכסים את הנקודות, כך שהתוכן עצמו נשאר על רקע נקי.

### פס הלשונית

פס בגובה 6px בראש הכרטיס, עם שלושה מקטעים שווים, **בסדר קבוע משמאל לימין**:
פטרול (`--color-primary`), חרדל (`--color-celebrate`), אדמה (`--color-accent`).

```js
backgroundColor: 'var(--color-surface)',
backgroundImage:
  'linear-gradient(to right, var(--color-primary) 0 33.333%, var(--color-celebrate) 33.333% 66.666%, var(--color-accent) 66.666% 100%)',
backgroundSize: '100% 6px',
backgroundRepeat: 'no-repeat',
backgroundPosition: 'top',
backgroundOrigin: 'border-box',
```

- **רק בראש כרטיסים ראשיים** (הכרטיס המרכזי במסך). לא בכל כרטיס, לא ברשימות ולא בחלונות קטנים.
- הסדר והצבעים קבועים. לא מוסיפים מקטעים ולא מחליפים צבעים.
- `linear-gradient` משמש כאן רק כדי לצייר שלושה צבעים **אחידים** עם עצירות חדות. זה החריג היחיד לאיסור על הדרגות צבע: אין מעבר בין הצבעים.
- `backgroundOrigin: 'border-box'` גורם לפס לכסות גם את הגבול העליון ולהיחתך לפי הפינות המעוגלות של הכרטיס.

---

## 10. מבנה האתר (Layout)

כל הדפים מוצגים בתוך `AppLayout` (`client/src/components/layout/`), שמוגדר ב-`App.js` כ-layout route:

```
<a class="skip-link">          דילוג לתוכן (מוסתר עד Tab)
<header class="app-header">    פס עליון דביק
  app-header__brand            לוגו + "SpeechCare AI" (מימין)
  app-header__menu-toggle      כפתור תפריט (רק עד 768px)
  <nav class="app-header__nav" aria-label="ניווט ראשי">   קישורים (משמאל)
<main id="main-content" class="app-main">   הדף הנוכחי (<Outlet />)
```

### ה-Header

- דביק (`position: sticky`) בגובה `--header-height`, רקע `--header-bg`, גבול תחתון דק ו"מדף" שטוח (`--header-ledge`) – בלי צל מטושטש.
- **לוגו:** שלושה פסים אנכיים מעוגלים בגבהים שונים, כמו גל קול, בצבעי פס הלשונית (פטרול, חרדל, אדמה). עשוי ב-CSS בלבד.
- **ניווט:** קישורי `NavLink`. קישור פעיל בצבע `--nav-link-active` עם פס תחתון בעובי `--nav-link-active-bar-size` בצבע `--nav-link-active-bar`. ב-hover הצבע מתכהה בעדינות. הפוקוס – מסגרת החרדל הגלובלית.
- העיצוב כולו ב-`layout.css` עם שמות BEM (`app-header__nav-link--active`), בלי inline styles, ועם מאפיינים לוגיים בלבד (`margin-inline`, `inset-inline-start`…) כדי ש-RTL יעבוד נכון.

### משתני מבנה

| משתנה                 | ערך                | שימוש                                  |
| --------------------- | ------------------ | -------------------------------------- |
| `--header-height`     | 64px               | גובה ה-Header                          |
| `--content-max-width` | 1120px             | רוחב מקסימלי של התוכן וה-Header        |
| `--layout-gutter`     | `var(--space-5)`   | ריווח הצד (16px עד 480px)              |
| `--z-header`          | 100                | שכבת ה-Header                          |
| `--z-skip-link`       | 200                | קישור הדילוג, מעל ה-Header             |

### משתנים סמנטיים

כל חלק במבנה מקבל משתנה משלו שמצביע על צבע בסיס. כדי לשנות, למשל, את רקע ה-Header, משנים רק את `--header-bg`.

| משתנה                        | מצביע על                 |
| ---------------------------- | ------------------------ |
| `--header-bg`                | `--color-surface`        |
| `--header-border`            | `--color-line`           |
| `--header-ledge`             | `--shadow-card`          |
| `--header-text`              | `--color-ink`            |
| `--nav-link-text`            | `--color-ink-muted`      |
| `--nav-link-hover`           | `--color-ink`            |
| `--nav-link-active`          | `--color-primary`        |
| `--nav-link-active-bar`      | `--color-accent`         |
| `--nav-panel-bg`             | `--color-surface`        |
| `--nav-panel-link-hover-bg`  | `--color-primary-soft`   |
| `--menu-toggle-border`       | `--color-line-strong`    |
| `--menu-toggle-icon`         | `--color-ink`            |
| `--skip-link-bg`             | `--color-ink`            |
| `--skip-link-text`           | `--color-on-dark`        |
| `--logo-bar-1/2/3`           | primary / celebrate / accent |

### רספונסיביות – נקודת שבירה 768px

- **מעל 768px:** הניווט בשורה, משמאל.
- **עד 768px:** הניווט מוסתר, ובמקומו כפתור תפריט (שלושה קווים, `aria-expanded`, `aria-controls`, `aria-label="פתיחת תפריט"`). הכפתור פותח פאנל מתחת ל-Header; בפאנל הפס של הקישור הפעיל עובר לצד הקישור.
- הפאנל נסגר כשבוחרים קישור, כשלוחצים Escape (והפוקוס חוזר לכפתור), וכשהמסך מתרחב מעבר ל-768px.
- **עד 480px:** ריווח הצד יורד ל-`--space-4` ושם האתר קטן ל-`--text-lg`, כדי שהכול ייכנס ברוחב 360px.
- נקודת השבירה כתובה גם ב-`Header.js` (`DESKTOP_QUERY`). משנים את שתיהן יחד.

### נגישות

- קישור "דילוג לתוכן" ראשון בדף, מוסתר עד שמגיעים אליו ב-Tab, ומוביל ל-`<main id="main-content">`.
- תגיות סמנטיות: `<header>`, `<nav aria-label="ניווט ראשי">`, `<main>`.

### הוספת דף חדש לתפריט

1. יוצרים את הדף ב-`client/src/pages/` ומוסיפים לו `<Route>` ב-`App.js`, **בתוך** ה-Route של `AppLayout`.
2. מוסיפים שורה אחת ב-`client/src/config/navigation.js`:

```js
{ label: 'התרגולים שלי', to: '/practice' },
```

אין צורך לגעת ב-Header.

---

## 11. לא עושים

- ❌ סגול או אינדיגו – בשום מקום.
- ❌ הדרגות צבע (gradients). החריג היחיד: פס הלשונית, עם עצירות חדות בלבד (סעיף 9).
- ❌ זוהר (glow) או צל צבעוני מטושטש.
- ❌ glassmorphism (רקע שקוף עם טשטוש).
- ❌ כפתורים בצורת גלולה.
- ❌ אימוג'י ככפתורים או כאייקונים של פעולה.
- ❌ צבעים, גופנים או מידות קבועים בקוד – תמיד משתנה מ-`theme.css`.
- ❌ accent ליותר מפעולה אחת במסך, או celebrate לכל דבר שאינו הצלחה, נקודות או פוקוס.
