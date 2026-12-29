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
6. מחברים את תהליך ה-Release של GitHub ל-Render. בלי השלב הזה גרסאות חדשות לא יעלו:
   1. ב-Render, בכל אחד משני השירותים: **Settings → Deploy Hook**, ומעתיקים את הכתובת.
   2. ב-GitHub: **Settings → Environments → production** (אם הסביבה לא קיימת, יוצרים אותה), ומוסיפים שני **Environment secrets**:
      - `SERVER_DEPLOY_HOOK_URL`: הכתובת של `speechcare-ai-server`
      - `CLIENT_DEPLOY_HOOK_URL`: הכתובת של `speechcare-ai-client`
   > ⚠️ גם הכתובות האלה סודיות: מי שמחזיק בהן יכול להפעיל פריסה. לא שומרים אותן בקוד.

## בדיקה

1. `https://speechcare-ai-server.onrender.com/api/health` מחזיר `{"status": "ok", "environment": "production", "database_configured": true}`.
2. באתר הלקוח: הרשמה וכניסה עובדות.
3. רענון של הדף `/hello` מציג את האתר ולא שגיאת 404.

## עדכון גרסה

הפריסה מופעלת רק מ-GitHub, דרך [`release.yml`](../../.github/workflows/release.yml):

1. עושים merge ל-`main`, וה-**Build** רץ.
2. אם ה-Build עבר, ה-**Release** קורא לשני ה-Deploy Hooks, ו-Render מעלה את הגרסה החדשה.

הפריסה האוטומטית של Render כבויה בכוונה (`autoDeployTrigger: 'off'` ב-`render.yaml`). אם מפעילים אותה, כל גרסה תיפרס פעמיים.

פריסה חוזרת ידנית: ב-GitHub, **Actions → Build → Run workflow** על `main`.

## משתני סביבה

| משתנה | שירות | תפקיד |
|-------|-------|-------|
| `SUPABASE_URL`, `SUPABASE_KEY` | שרת | חיבור לבסיס הנתונים. מוזנים ב-Render בלבד |
| `ALLOWED_ORIGINS` | שרת | כתובות הלקוח שמורשות לפנות לשרת (CORS), מופרדות בפסיק. ברירת מחדל: `http://localhost:3000` |
| `APP_ENV` | שרת | שם הסביבה שמוצג ב-`/api/health`. ברירת מחדל: `development` |
| `REACT_APP_SERVER_URL` | לקוח | כתובת השרת. נכנסת לקוד בזמן ה-build, ולכן שינוי דורש פריסה מחדש |

## מגבלות התוכנית החינמית

- השרת נרדם אחרי 15 דקות בלי פניות, והפנייה הבאה מחכה כדקה עד שהוא מתעורר. לפני הדגמה פותחים את `/api/health` מראש.
- קבצים שהשרת שומר בדיסק נמחקים. הקלטות צריך לשמור באחסון חיצוני, למשל Supabase Storage.

## תקלות נפוצות

| תקלה | סיבה אפשרית |
|------|-------------|
| `לא ניתן להתחבר לשרת` | השרת מתעורר (מחכים כדקה), או שאחת הכתובות ב-`render.yaml` לא נכונה |
| שגיאת CORS בדפדפן | `ALLOWED_ORIGINS` לא זהה לכתובת הלקוח |
| גרסה חדשה לא עלתה אחרי merge | ה-Build נכשל, או ששני ה-secrets של ה-Deploy Hooks לא הוגדרו. בודקים ב-GitHub, בלשונית **Actions** |
| השרת לא עולה | `SUPABASE_URL` או `SUPABASE_KEY` חסרים או שגויים. בודקים ב-**Logs** של השירות |
