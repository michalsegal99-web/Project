# SpeechCare AI — WordsApp

מערכת חכמה לזיהוי וניתוח שגיאות היגוי באמצעות הקלטות דיבור ובינה מלאכותית.

הקוד נמצא בתיקיית [`WordsApp/`](WordsApp/). מדריך התקנה והרצה מפורט: [`WordsApp/README.md`](WordsApp/README.md).

## טכנולוגיות

| שכבה | טכנולוגיה |
|------|-----------|
| לקוח | React |
| שרת | FastAPI (Python) |
| בסיס נתונים | Supabase (PostgreSQL) |
| סביבת הרצה | Docker Compose |

## תרומה לפרויקט

כל שינוי ל-`main` נכנס **רק דרך Pull Request**.

1. עובדים על branch ייעודי (לא על `main`).
2. פותחים Pull Request ל-`main`.
3. מקבלים review / Approve לפי מדיניות הענף.
4. רק אז ממזגים.

מדריך מלא לתהליך: [`WordsApp/docs/PR_GUIDE/README.md`](WordsApp/docs/PR_GUIDE/README.md).

### מדיניות ענף `main`

ב-GitHub מוגדרת **Branch protection** על `main`:

- חובה Pull Request לפני merge
- חובה לפחות אישור אחד (Approve) לפני merge
- אין push ישיר ל-`main`

### Build אוטומטי

ה-pipeline שב-[`.github/workflows/build.yml`](.github/workflows/build.yml) רץ בכל Pull Request ל-`main` ובכל merge:

- **Frontend build** — התקנה, lint, בדיקת פורמט ו-build
- **Backend build** — התקנה, קומפילציה ובדיקה שהשרת עולה (`/api/health`)

את התוצאה רואים בלשונית **Checks** ב-PR. ממזגים רק כששתי הבדיקות ירוקות.

### Release אוטומטי

ה-pipeline שב-[`.github/workflows/release.yml`](.github/workflows/release.yml) מפעיל פריסה של השרת והלקוח מ-`main`, רק אחרי שה-Build על `main` עבר. Pull Request לא מפעיל פריסה.

**הגדרה חד-פעמית:** ב-GitHub, תחת **Settings → Environments → production** (אם הסביבה לא קיימת, יוצרים אותה), מוסיפים שני **Environment secrets** עם כתובות ה-Deploy Hook משירות האירוח:

| Secret | ערך |
|--------|-----|
| `SERVER_DEPLOY_HOOK_URL` | ה-Deploy Hook של השרת |
| `CLIENT_DEPLOY_HOOK_URL` | ה-Deploy Hook של הלקוח |

- הכתובות סודיות: מי שמחזיק בהן יכול להפעיל פריסה. לא שומרים אותן בקוד.
- כל עוד שני ה-secrets לא הוגדרו, ה-pipeline מציג אזהרה ולא פורס.
- בשירות האירוח בוחרים את הענף `main` ומכבים פריסה אוטומטית, כדי שלא תהיה פריסה כפולה.
- פריסה חוזרת ידנית: **Actions → Build → Run workflow** על `main`.
- סימון ירוק אומר שהפריסה **הופעלה**. אם היא הסתיימה בהצלחה רואים בשירות האירוח.

## צוות

שרה גולדפילד · אלישבע בלסברגר · נריה (שרית) יסכה · מיכל סגל
