# אירוח המערכת ב-Render

הלקוח והשרת מתארחים ב-[Render](https://render.com), לפי ההגדרות בקובץ [`render.yaml`](../../render.yaml) שבשורש ה-repo. בסיס הנתונים נשאר ב-Supabase.

| שירות | סוג | כתובת מתוכננת |
|-------|-----|---------------|
| `speechcare-ai-client` | Static Site (React) | https://speechcare-ai-client.onrender.com |
| `speechcare-ai-server` | Web Service (FastAPI) | https://speechcare-ai-server.onrender.com |

## הקמה ראשונה (פעם אחת)

לפני שמתחילים: `render.yaml` צריך להיות ב-`main`, וטבלת `users` צריכה להיות קיימת ב-Supabase ([README, שלב 2](../README.md)).

1. נכנסים ל-https://dashboard.render.com עם חשבון GitHub שיש לו גישה ל-repo.
2. לוחצים **New → Blueprint** ובוחרים את ה-repo. Render קורא את `render.yaml` ומציג את שני השירותים.
3. ממלאים את `SUPABASE_URL` ואת `SUPABASE_KEY` (אותם ערכים כמו בקובץ `.env` המקומי).
   > ⚠️ `SUPABASE_KEY` הוא מפתח סודי. מזינים אותו רק ב-Render, בשירות השרת, ולעולם לא בקוד או בשירות הלקוח.
4. מאשרים את היצירה ומחכים ששני השירותים יעלו.
5. משווים את הכתובות ש-Render נתן לטבלה למעלה. אם הן שונות, מעדכנים ב-`render.yaml` את `ALLOWED_ORIGINS` (כתובת הלקוח) ואת `REACT_APP_SERVER_URL` (כתובת השרת), וגם את הטבלה.

## בדיקה

1. `https://speechcare-ai-server.onrender.com/api/health` מחזיר `{"status":"ok"}`.
2. באתר הלקוח: הרשמה וכניסה עובדות.
3. רענון של הדף `/hello` מציג את האתר ולא שגיאת 404.

## עדכון גרסה

אחרי כל merge ל-`main`, Render מעלה גרסה חדשה רק אם ה-build ב-GitHub עבר. אם לא רצה אף בדיקה על הקומיט, לא תהיה פריסה.

## משתני סביבה

| משתנה | שירות | תפקיד |
|-------|-------|-------|
| `SUPABASE_URL`, `SUPABASE_KEY` | שרת | חיבור לבסיס הנתונים. מוזנים ב-Render בלבד |
| `ALLOWED_ORIGINS` | שרת | כתובות הלקוח שמורשות לפנות לשרת (CORS), מופרדות בפסיק. ברירת מחדל: `http://localhost:3000` |
| `REACT_APP_SERVER_URL` | לקוח | כתובת השרת. נכנסת לקוד בזמן ה-build, ולכן שינוי דורש פריסה מחדש |

## מגבלות התוכנית החינמית

- השרת נרדם אחרי 15 דקות בלי פניות, והפנייה הבאה מחכה כדקה עד שהוא מתעורר. לפני הדגמה פותחים את `/api/health` מראש.
- קבצים שהשרת שומר בדיסק נמחקים. הקלטות צריך לשמור באחסון חיצוני, למשל Supabase Storage.

## תקלות נפוצות

| תקלה | סיבה אפשרית |
|------|-------------|
| `לא ניתן להתחבר לשרת` | השרת מתעורר (מחכים כדקה), או שאחת הכתובות ב-`render.yaml` לא נכונה |
| שגיאת CORS בדפדפן | `ALLOWED_ORIGINS` לא זהה לכתובת הלקוח |
| השרת לא עולה | `SUPABASE_URL` או `SUPABASE_KEY` חסרים או שגויים. בודקים ב-**Logs** של השירות |
