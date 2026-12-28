# הנחיות עיצוב – SpeechCare AI

מסמך זה מגדיר את שפת העיצוב הבסיסית של הלקוח (WordsApp/client): צבעים, גופנים, מרווחים וצורה.
כל הערכים מוגדרים כמשתני CSS בקובץ `client/src/styles/theme.css`. אין לכתוב צבעים או מידות קבועים בקוד – תמיד להשתמש במשתנה.

---

## 1. הקונספט: "דפוס על נייר"

"דפוס על נייר" הוא המשך של הקונספט הקודם, "מחברת של קלינאית". נשארים הנייר החם, הדיו הכהה וצבעי כלי הכתיבה (עט פטרול, עיפרון אדמה, מרקר חרדל), אבל הכול עשיר יותר:

- **פחות לבן** – רקע חול חם (`--color-paper`) וכרטיסים בצבע שמנת (`--color-surface`), במקום לבן בוהק.
- **גבולות דיו ברורים** – כפתורים וכרטיסים מוקפים בגבול דיו של 2px (`--border-ink`), כמו הדפסה.
- **צל "הדפסה"** – צל חד ומוזז, בלי טשטוש, שנופל כלפי מטה ושמאלה (לכיוון סוף השורה ב-RTL). הכפתורים "מתרוממים" ממנו ב-hover ו"נלחצים לתוך הנייר" בלחיצה.
- **Header כהה** – פס עליון בפטרול עמוק עם קו חרדל, שמעגן את הדף.

למה דווקא זה:

- **מוכר ומרגיע** – המחברת והדף המודפס הם כלי העבודה היומיומיים של הקלינאית, והמטופל מכיר אותם מהטיפול עצמו.
- **מקצועי וידידותי בו בזמן** – הדיו הכהה והגבולות הברורים משדרים רצינות; הצבעים החמים מונעים תחושה קלינית וקרה.
- **ייחודי** – לא נראה כמו תבנית גנרית או כמו ממשק "בסגנון AI". אין סגול, אין הדרגות, אין זוהר ואין צללים מטושטשים.
- **קריא** – רקע חם ולא לבן בוהק מפחית עייפות בקריאה ממושכת, וכל הצירופים עומדים ב-WCAG AA.

---

## 2. צבעים

### נייר ודיו

| משתנה                   | ערך       | מתי משתמשים                                              |
| ----------------------- | --------- | -------------------------------------------------------- |
| `--color-paper`         | `#F3EBDD` | רקע הדף (חול חם), hover של כפתור secondary                |
| `--color-paper-dot`     | `#E3D6C1` | הנקודות ברקע המחברת, המסלול של ה-Spinner                  |
| `--color-surface`       | `#FFF8EC` | כרטיסים, דיאלוג, כפתור secondary (שמנת)                   |
| `--color-field-bg`      | `#FFFDF6` | רקע שדות הקלט                                            |
| `--color-ink`           | `#1E2A32` | טקסט ראשי, כותרות, גבולות דיו וצל ההדפסה                  |
| `--color-ink-muted`     | `#5B6770` | טקסט משני, תיאורים, תוויות עזר                           |
| `--color-line`          | `#E6DDCF` | קווי הפרדה עדינים                                        |
| `--color-line-strong`   | `#D9CFBF` | קווי הפרדה חזקים יותר                                    |
| `--color-line-input`    | `#938878` | גבול שדות קלט (3.3:1 על surface)                         |

### כלי כתיבה

| משתנה                    | ערך       | מתי משתמשים                                                  |
| ------------------------ | --------- | ------------------------------------------------------------ |
| `--color-primary`        | `#0E6B63` | ירוק פטרול – פעולות רגילות, קישורים, פוקוס של שדה            |
| `--color-primary-hover`  | `#0C5E57` | primary במצב hover                                           |
| `--color-primary-deep`   | `#0B4F4A` | פטרול עמוק – רקע ה-Header                                     |
| `--color-primary-ink`    | `#0A4D47` | טקסט פטרול כהה – כפתור ghost, כותרת וגבול של הודעת info      |
| `--color-primary-soft`   | `#E2F0EC` | רקע עדין בגוון פטרול                                         |
| `--color-accent`         | `#C24A26` | אדמה כתומה – **הפעולה המרכזית במסך בלבד**, קו הגל            |
| `--color-accent-hover`   | `#A93F20` | accent במצב hover                                            |
| `--color-accent-light`   | `#E8734F` | הפס השלישי בלוגו – **על רקע כהה בלבד**                       |
| `--color-accent-soft`    | `#FBE6DD` | רקע עדין בגוון אדמה                                          |
| `--color-celebrate`      | `#F2B23A` | חרדל – **הצלחות בתרגול, נקודות, פוקוס, וקווי הדגשה** (קו ה-Header, קישור פעיל, מרקר ghost) |
| `--color-celebrate-soft` | `#FCEFD3` | רקע עדין להודעת הצלחה בתרגול / תג נקודות                     |
| `--color-celebrate-ink`  | `#7A5300` | טקסט על רקע celebrate-soft                                   |
| `--color-on-dark`        | `#FFF8EC` | טקסט על רקע כהה או צבעוני (Header, primary, accent, סמלי הודעות) |
| `--color-on-dark-muted`  | `#C9DCD6` | קישורים לא פעילים ב-Header                                    |

### הודעות ומצבים

לכל סוג הודעה שלושה צבעים: רקע (`-soft`), גבול שמשמש גם לכותרת (`-border`), וצבע ריבוע הסמל.

| סוג     | רקע                               | גבול וכותרת                          | סמל                          |
| ------- | --------------------------------- | ------------------------------------ | ---------------------------- |
| error   | `--color-error-soft` `#FBE3DC`    | `--color-error-border` `#8E2A1E`     | `--color-error` `#B3261E`    |
| success | `--color-success-soft` `#E1EEDD`  | `--color-success-border` `#1F5C34`   | `--color-success` `#2F7D46`  |
| warning | `--color-warning-soft` `#FCEBC6`  | `--color-warning-border` `#6B4600`   | `--color-warning` `#8A5A00`  |
| info    | `--color-info-soft` `#DCEBE6`     | `--color-primary-ink` `#0A4D47`      | `--color-primary` `#0E6B63`  |

`--color-error` משמש גם לטקסט של הודעת שגיאה בשדה ולכוכבית של שדה חובה.

### חוקי שימוש

- **accent** – רק לפעולה מרכזית **אחת** בכל מסך (למשל "התחל הקלטה"). כל שאר הפעולות ב-primary או secondary.
- **celebrate** – רק להצלחות, לנקודות, לפוקוס ולקווי ההדגשה שמפורטים בטבלה. לא לקישוטים, לא לכותרות ולא לכפתורים.
- **accent-light** – רק על ה-Header הכהה. על רקע בהיר הניגודיות שלו לא מספיקה.
- טקסט בהיר (`--color-on-dark`) מופיע רק על רקע כהה או צבעוני: primary-deep, primary, accent וסמלי ההודעות.

### ניגודיות (WCAG AA)

כל הערכים נמדדו לפי נוסחת WCAG 2.1, וכולם עוברים AA (4.5:1 לטקסט, 3:1 לגבול של שדה).

| צירוף                               | יחס ניגודיות |
| ----------------------------------- | ------------ |
| on-dark על primary-deep (Header)    | 8.91:1       |
| celebrate על primary-deep           | 5.02:1       |
| on-dark-muted על primary-deep       | 6.58:1       |
| ink על paper                        | 12.38:1      |
| ink על surface                      | 13.89:1      |
| ink-muted על surface                | 5.5:1        |
| on-dark על primary                  | 6.02:1       |
| on-dark על accent                   | 4.62:1       |
| ink על celebrate                    | 7.82:1       |
| כותרת error על הרקע שלה             | 6.85:1       |
| כותרת success על הרקע שלה           | 6.62:1       |
| כותרת info על הרקע שלה              | 7.88:1       |
| כותרת warning על הרקע שלה           | 7.13:1       |
| גבול השדה (line-input) על surface   | 3.3:1        |

> on-dark על accent הוא 4.62:1, קרוב לסף. לא מבהירים את accent ולא מקטינים טקסט על accent מתחת ל-`--text-sm`.
> על רקע celebrate תמיד כותבים ב-ink, לעולם לא בטקסט בהיר.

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

| משתנה                  | ערך                                 | שימוש                                         |
| ---------------------- | ----------------------------------- | --------------------------------------------- |
| `--radius-sm`          | 6px                                 | תגים, אלמנטים קטנים                           |
| `--radius-md`          | 10px                                | כפתורים, שדות קלט, הודעות                     |
| `--radius-card`        | 14px                                | כרטיסים ודיאלוג                               |
| `--radius-lg`          | 16px                                | שמור לאלמנטים גדולים                          |
| `--border-ink`         | `2px solid var(--color-ink)`        | גבול דיו של כפתורים וכרטיסים                  |
| `--shadow-print`       | `-3px 3px 0 var(--color-ink)`       | צל הדפסה של כפתור                             |
| `--shadow-print-hover` | `-4px 4px 0 var(--color-ink)`       | צל הדפסה של כפתור ב-hover                     |
| `--shadow-card`        | `-5px 5px 0 rgba(30, 42, 50, 0.16)` | צל הדפסה עדין של כרטיס                        |
| `--transition-fast`    | 150ms                               | מעברי hover ולחיצה                            |

**צל ההדפסה:** תמיד חד (blur 0). היסט ה-x שלילי בכוונה: האתר מימין לשמאל, ולכן הצל נופל כלפי מטה ו**שמאלה**, לכיוון סוף השורה.

**כרטיסים** (כרטיס הדמו, החלקים בדף `/components`, Dialog) משתמשים במשתנים הסמנטיים `--card-bg`, `--card-border`, `--card-radius` ו-`--card-shadow`.

### נקודות שבירה

480px (טלפון), 768px (טאבלט), 1024px (מחשב).
אי אפשר להשתמש במשתני CSS בתוך media queries, ולכן הערכים כתובים ישירות – רק אלה.

---

## 5. מפרט כפתורים

> המפרט ממומש ברכיב `Button` (סעיף 11). בקוד חדש משתמשים ברכיב, לא כותבים כפתור מאפס.

הכפתורים נראים כמו **הדפסה על נייר**: גבול דיו וצל חד ומוזז. ב-hover הם "מתרוממים", ובלחיצה "נלחצים לתוך הנייר".

| סוג       | רקע (hover)                                  | טקסט                  | גבול וצל                                    |
| --------- | -------------------------------------------- | --------------------- | ------------------------------------------- |
| primary   | `--color-primary` (`--color-primary-hover`)  | `--color-on-dark`     | `--border-ink`, `--shadow-print`            |
| accent    | `--color-accent` (`--color-accent-hover`)    | `--color-on-dark`     | `--border-ink`, `--shadow-print`            |
| secondary | `--color-surface` (`--color-paper`)          | `--color-ink`         | `--border-ink`, `--shadow-print`            |
| ghost     | שקוף                                         | `--color-primary-ink` | בלי גבול ובלי צל. ב-hover: קו מרקר בחרדל    |

**משותף לכל הסוגים (חוץ מ-ghost):**

- פינות `--radius-md` (10px). ריווח פנימי `10px 20px`. גופן `--font-body`, משקל 500, גודל `--text-base`.
- **hover:** צבע ה-hover, `transform: translate(1px, -1px)` ו-`box-shadow: var(--shadow-print-hover)`.
- **לחיצה (active):** `transform: translate(-3px, 3px)` ו-`box-shadow: none` – הכפתור זז בדיוק למקום הצל.
- **מעבר:** `--transition-fast`, ומתבטל ב-`prefers-reduced-motion`.
- **disabled ו-loading:** בלי צל ובלי תזוזה, `opacity: var(--button-disabled-opacity)`.
- **גובה מינימלי:** `--touch-target` (44px), גם בגודל sm.
- **פוקוס:** מסגרת חרדל (ראו סעיף 6).

**ghost:** טקסט בצבע `--color-primary-ink`. ב-hover ובפוקוס נפרש מתחת לטקסט "קו מרקר" בחרדל בגובה כ-40% מהטקסט, מצד ההתחלה של השורה (מימין). המרקר מצויר עם `linear-gradient` של צבע **אחיד אחד** (אותו צבע בשתי הנקודות) – לא מעבר צבע – כי כך אפשר להנפיש את הרוחב שלו עם `background-size`.

**אסור:** gradient אמיתי, glow, צורת גלולה (`border-radius` גדול מ-`--radius-md`), צל מטושטש.

```css
.ui-button {
  border: var(--border-ink);
  border-radius: var(--radius-md);
  background-color: var(--color-primary);
  box-shadow: var(--shadow-print);
  color: var(--color-on-dark);
  transition: background-color var(--transition-fast), box-shadow var(--transition-fast),
    transform var(--transition-fast);
}
.ui-button:hover {
  background-color: var(--color-primary-hover);
  box-shadow: var(--shadow-print-hover);
  transform: translate(1px, -1px);
}
.ui-button:active {
  box-shadow: none;
  transform: translate(-3px, 3px);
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
  background: var(--card-bg);
  border: var(--card-border);
  border-radius: var(--card-radius);
  box-shadow: var(--card-shadow);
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
background-image: radial-gradient(var(--color-paper-dot) 1.5px, transparent 1.5px);
background-size: 22px 22px;
```

- הרקע מתחת לנקודות הוא תמיד `--color-paper`.
- הנקודות רק ב-`--color-paper-dot`, כדי שיישארו עדינות ולא יפריעו לקריאה. לא משנים את הגודל או את הצבע.
- כרטיסים (`--color-surface`) מכסים את הנקודות, כך שהתוכן עצמו נשאר על רקע נקי.

### פס הלשונית

פס בגובה 6px בראש הכרטיס, עם שלושה מקטעים שווים, **בסדר קבוע משמאל לימין**:
פטרול (`--color-primary`), חרדל (`--color-celebrate`), אדמה (`--color-accent`).

הפס מוגדר פעם אחת ב-`theme.css` כ-`--tab-strip-image` ו-`--tab-strip-height`, ומשמש את כרטיס הדמו ואת `Dialog`:

```js
backgroundColor: 'var(--card-bg)',
backgroundImage: 'var(--tab-strip-image)',
backgroundSize: '100% var(--tab-strip-height)',
backgroundRepeat: 'no-repeat',
backgroundPosition: 'top',
backgroundOrigin: 'padding-box',
backgroundClip: 'padding-box',
```

- **רק בראש כרטיסים ראשיים** (הכרטיס המרכזי במסך). לא בכל כרטיס, לא ברשימות ולא בחלונות קטנים.
- הסדר והצבעים קבועים. לא מוסיפים מקטעים ולא מחליפים צבעים.
- `linear-gradient` משמש כאן רק כדי לצייר שלושה צבעים **אחידים** עם עצירות חדות. זה החריג היחיד לאיסור על הדרגות צבע: אין מעבר בין הצבעים.
- `padding-box` שם את הפס **בתוך** גבול הדיו, כך שהגבול ממסגר אותו, והפס נחתך לפי הפינות הפנימיות.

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

- דביק (`position: sticky`) בגובה `--header-height`. **רקע כהה** בפטרול עמוק (`--header-bg`), טקסט בהיר, וקו חרדל של 3px בתחתית (`--header-border`, `--header-border-size`) – בלי צל.
- **לוגו:** שלושה פסים אנכיים מעוגלים בגבהים שונים, כמו גל קול: שמנת, חרדל ואדמה בהירה (`--color-accent-light`), כדי שייראו על הרקע הכהה. עשוי ב-CSS בלבד.
- **ניווט:** קישורי `NavLink`. קישור לא פעיל ב-`--nav-link-text` (שמנת עמומה), ב-hover ובמצב פעיל ב-`--color-on-dark`. לקישור הפעיל פס תחתון בעובי `--nav-link-active-bar-size` בחרדל.
- **פאנל המובייל:** אותו רקע כהה כמו ה-Header, עם קו חרדל בתחתית. ב-hover הקישור מקבל רקע `--color-primary`. כפתור התפריט: גבול 2px וקווים ב-`--color-on-dark`.
- **פוקוס:** מסגרת החרדל הגלובלית. על הפטרול העמוק הניגודיות שלה 5.02:1, כך שהיא בולטת היטב.
- **קישור "דילוג לתוכן":** רקע דיו, טקסט שמנת (13.89:1) וגבול חרדל, כדי שיבלוט גם כשהוא מופיע מעל ה-Header הכהה.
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
| `--header-bg`                | `--color-primary-deep`   |
| `--header-text`              | `--color-on-dark`        |
| `--header-border`            | `--color-celebrate` (3px, `--header-border-size`) |
| `--nav-link-text`            | `--color-on-dark-muted`  |
| `--nav-link-hover`           | `--color-on-dark`        |
| `--nav-link-active`          | `--color-on-dark`        |
| `--nav-link-active-bar`      | `--color-celebrate`      |
| `--nav-panel-bg`             | `--header-bg`            |
| `--nav-panel-link-hover-bg`  | `--color-primary`        |
| `--menu-toggle-border`       | `--color-on-dark`        |
| `--menu-toggle-icon`         | `--color-on-dark`        |
| `--skip-link-bg`             | `--color-ink`            |
| `--skip-link-text`           | `--color-on-dark`        |
| `--skip-link-border`         | `--color-celebrate`      |
| `--logo-bar-1/2/3`           | on-dark / celebrate / accent-light |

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

## 11. רכיבים משותפים

הרכיבים נמצאים ב-`client/src/components/ui/`. לכל רכיב קובץ JS וקובץ CSS, ומייבאים את כולם מנקודה אחת:

```js
import { Button, TextField, Dialog, Alert } from '../components/ui';
```

> **את כל הרכיבים בכל המצבים אפשר לראות בדף [`/components`](http://localhost:3000/components)** (בסביבת פיתוח בלבד; בגרסת production הדף והקישור אליו לא קיימים).

**עקרונות משותפים לכל הרכיבים:**

- בלי צבעים או מידות בקוד. לכל רכיב משתנים סמנטיים משלו ב-`theme.css` (`--button-*`, `--field-*`, `--dialog-*`, `--alert-*`, `--spinner-*`), שמצביעים על צבעי הבסיס. משנים צבע של רכיב במקום אחד.
- בלי inline styles. שמות מחלקה בסגנון BEM עם הקידומת `ui-` (`ui-button`, `ui-button--accent`, `ui-button__label`).
- מאפיינים לוגיים בלבד (`padding-inline`, `border-inline-start`...), כך שהכול עובד נכון מימין לשמאל.
- כל רכיב מקבל `className` נוסף, כדי להוסיף ריווח או מיקום מבחוץ בלי לשנות את הרכיב.

### Button

**מתי:** כל פעולה שמשתמש מפעיל. קישור למעבר בין דפים נשאר `Link`.

| prop        | ערכים                                         | ברירת מחדל  |
| ----------- | --------------------------------------------- | ----------- |
| `variant`   | `primary` / `accent` / `secondary` / `ghost`  | `primary`   |
| `size`      | `md` / `sm`                                   | `md`        |
| `fullWidth` | true / false                                  | false       |
| `loading`   | true / false                                  | false       |
| `disabled`  | true / false                                  | false       |
| `type`      | `button` / `submit` / `reset`                 | `button`    |

- עיצוב לפי מפרט הכפתורים (סעיף 5): גבול דיו, צל הדפסה, "התרוממות" ב-hover ו"לחיצה לתוך הנייר".
- `primary` – פעולה רגילה. `accent` – **רק לפעולה המרכזית אחת במסך**. `secondary` – פעולה חלופית (ביטול, חזרה). `ghost` – פעולה משנית קטנה בתוך טקסט.

```jsx
<Button variant="accent" loading={isSaving} onClick={handleSave}>
  התחלת הקלטה
</Button>
```

**נגישות:**
- ב-`loading` הכפתור מקבל `aria-busy="true"` ו-`aria-disabled="true"`: הלחיצה לא עושה כלום, אבל הפוקוס לא הולך לאיבוד. הטקסט נשאר (שקוף), כך שהרוחב לא קופץ וקורא המסך עדיין מקריא אותו.
- `disabled` אמיתי מוציא את הכפתור מסדר ה-Tab. משתמשים בו רק כשהפעולה באמת לא זמינה.
- כפתור בלי טקסט (אייקון בלבד) חייב `aria-label`.

### TextField

**מתי:** כל שדה טקסט בטופס (מייל, סיסמה, שם, מספר).

| prop       | תיאור                                                   |
| ---------- | ------------------------------------------------------- |
| `label`    | **חובה.** התווית שמעל השדה                               |
| `hint`     | הסבר קצר מתחת לשדה                                       |
| `error`    | הודעת שגיאה. כשיש ערך, הגבול נצבע ב-`--alert-error-border` |
| `required` | מוסיף כוכבית ו-`required`                               |
| `type`     | ברירת מחדל `text`                                       |
| כל השאר    | `value`, `onChange`, `autoComplete` וכו' עוברים ל-input  |

```jsx
<TextField
  label="מספר טלפון"
  type="tel"
  hint="10 ספרות, בלי מקפים"
  error={phoneError}
  value={phone}
  onChange={(e) => setPhone(e.target.value)}
/>
```

**עיצוב:** רקע `--color-field-bg`, גבול 2px ב-`--color-line-input` (3.3:1), ב-hover `--color-ink-muted`, ובפוקוס גבול פטרול ומסגרת החרדל.

**נגישות:**
- ה-`id` נוצר אוטומטית (`useId`), וה-`label` מחובר לשדה.
- `aria-describedby` מחבר את ה-hint ואת ה-error, כך שקורא המסך מקריא אותם כשנכנסים לשדה.
- כשיש `error` השדה מקבל `aria-invalid="true"`.
- הכוכבית של שדה חובה מוסתרת מקוראי מסך, ובמקומה נקרא הטקסט "(שדה חובה)".
- לא משתמשים ב-placeholder במקום label.

### Dialog

**מתי:** החלטה או מידע שדורשים תשומת לב לפני שממשיכים (אישור מחיקה, שמירה). לא להודעות רגילות – לזה יש `Alert`.

| prop              | תיאור                                              |
| ----------------- | -------------------------------------------------- |
| `open`            | האם הדיאלוג פתוח                                    |
| `onClose`         | נקרא ב-Escape, בלחיצה על הרקע ובכפתור X             |
| `title`           | **חובה.** כותרת הדיאלוג                             |
| `children`        | התוכן                                               |
| `actions`         | הכפתורים שבתחתית (מיושרים לסוף השורה, משמאל)       |
| `closeOnBackdrop` | ברירת מחדל true. false כשאסור לאבד את מה שהוקלד     |

```jsx
<Dialog
  open={isOpen}
  onClose={() => setIsOpen(false)}
  title="מחיקת התרגול"
  actions={
    <>
      <Button variant="secondary" onClick={() => setIsOpen(false)}>ביטול</Button>
      <Button onClick={handleDelete}>מחיקה</Button>
    </>
  }
>
  <p>התרגול יימחק לצמיתות.</p>
</Dialog>
```

**עיצוב:** כרטיס שמנת עם גבול דיו, פס הלשונית בראשו (בתוך הגבול) וצל הדפסה (`--card-shadow`), מעל רקע `--dialog-backdrop` (דיו שקוף למחצה). בלי טשטוש של הרקע.

**נגישות:**
- נפתח ב-`createPortal` ל-`document.body`, עם `role="dialog"`, `aria-modal="true"` ו-`aria-labelledby` לכותרת.
- בפתיחה הפוקוס עובר לדיאלוג; Tab ו-Shift+Tab נשארים בתוכו; בסגירה הפוקוס חוזר לאלמנט שפתח אותו.
- כפתור הסגירה עם `aria-label="סגירה"`. גלילת הדף נעולה בזמן שהדיאלוג פתוח.

### Spinner

**מתי:** טעינה קצרה בתוך רכיב קטן. לאזור שלם משתמשים ב-`LoadingState`, ובכפתור ב-`loading` של `Button`.

| prop         | תיאור                                                  | ברירת מחדל |
| ------------ | ------------------------------------------------------ | ---------- |
| `size`       | `sm` / `md`                                            | `md`       |
| `label`      | הטקסט לקוראי מסך                                       | "טוען..."  |
| `decorative` | true כשהטעינה כבר מוכרזת במקום אחר (העיגול מוסתר)     | false      |

```jsx
<Spinner size="sm" />
```

**נגישות:** `role="status"` עם טקסט נסתר. ב-`prefers-reduced-motion` העיגול לא מסתובב.

### LoadingState

**מתי:** אזור שמחכה לנתונים מהשרת (רשימה, דף, כרטיס).

| prop    | תיאור          | ברירת מחדל |
| ------- | -------------- | ---------- |
| `label` | הטקסט שמוצג   | "טוען..."  |

```jsx
{isLoading && <LoadingState label="טוענים את ההקלטות..." />}
```

**נגישות:** האזור כולו `role="status"` ומוכרז פעם אחת; ה-Spinner שבתוכו מוסתר מקוראי מסך.

### Alert

**מתי:** הודעה בתוך הדף – תוצאה של פעולה (נשמר, נכשל), אזהרה או מידע.

| prop       | תיאור                                                 | ברירת מחדל |
| ---------- | ----------------------------------------------------- | ---------- |
| `variant`  | `info` / `success` / `warning` / `error`              | `info`     |
| `title`    | כותרת אופציונלית                                      | –          |
| `children` | ההודעה                                                | –          |
| `action`   | פעולה אופציונלית בצד ההודעה (בדרך כלל `Button` sm)    | –          |

```jsx
<Alert variant="success" title="נשמר">התרגול נוסף לרשימה.</Alert>
```

**עיצוב: "כרטיסיית תיוק".**
- בצד ההתחלה (מימין) ריבוע סמל בגודל `--alert-icon-size` (28px), עם עיגול `--alert-icon-radius` (7px), ברקע צבע הסמל של הסוג. בתוכו סמל ב-`--color-on-dark`: error `×`, success `✓`, warning `!`, info `i`.
- רקע `-soft` של הסוג, גבול 2px בצבע `-border` של הסוג, עיגול `--radius-md`, וצל הדפסה חד בגוון הסוג (`--alert-<סוג>-shadow`).
- כותרת בגופן `--font-heading` (משקל 400) בצבע הגבול של הסוג. גוף ההודעה ב-`--color-ink`.
- פעולה (למשל "נסו שוב"): `Button` מסוג secondary בגודל sm.

**נגישות:** `error` מוכרז מיד (`role="alert"`); שאר הסוגים ב-`role="status"`. ריבוע הסמל מסומן `aria-hidden`, כי המשמעות כבר נמסרת דרך ה-role והטקסט. הצבע והסמל אף פעם לא המידע היחיד – הטקסט (והכותרת) אומרים מה קרה.

### ErrorState

**מתי:** טעינה של אזור שלם נכשלה, ואפשר לנסות שוב.

| prop         | תיאור                                       | ברירת מחדל    |
| ------------ | ------------------------------------------- | ------------- |
| `title`      | כותרת                                       | "משהו השתבש"  |
| `children`   | פירוט השגיאה                                | –             |
| `onRetry`    | מה קורה ב"נסו שוב". בלעדיו אין כפתור        | –             |
| `retryLabel` | הטקסט של הכפתור                             | "נסו שוב"     |

```jsx
{error && (
  <ErrorState title="לא הצלחנו לטעון את ההודעה" onRetry={loadData}>
    {error}
  </ErrorState>
)}
```

**נגישות:** בנוי על `Alert` מסוג error, ולכן מוכרז מיד. כפתור "נסו שוב" הוא `Button` רגיל מסוג secondary.

---

## 12. לא עושים

- ❌ סגול או אינדיגו – בשום מקום.
- ❌ הדרגות צבע (gradients). החריגים היחידים: פס הלשונית (עצירות חדות, סעיף 9) ומרקר ה-ghost (צבע אחיד אחד, סעיף 5).
- ❌ זוהר (glow).
- ❌ צל מטושטש. רק צל הדפסה חד (`--shadow-print`, `--shadow-card`).
- ❌ glassmorphism (רקע שקוף עם טשטוש).
- ❌ כפתורים בצורת גלולה.
- ❌ אימוג'י ככפתורים או כאייקונים של פעולה.
- ❌ צבעים, גופנים או מידות קבועים בקוד – תמיד משתנה מ-`theme.css`.
- ❌ accent ליותר מפעולה אחת במסך, או celebrate לכל דבר שאינו הצלחה, נקודות או פוקוס.
