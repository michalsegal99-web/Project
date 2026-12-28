// הגדרות כלליות של הלקוח במקום אחד.
// כתובת השרת נלקחת ממשתנה סביבה אם הוגדר, ואחרת משתמשים בכתובת המקומית.
export const SERVER_URL = process.env.REACT_APP_SERVER_URL || 'http://localhost:8000';

export const APP_NAME = 'SpeechCare AI';

// האם האתר רץ בסביבת פיתוח (npm start). דפים לפיתוח בלבד, כמו /components, מוצגים רק כאן.
export const IS_DEVELOPMENT = process.env.NODE_ENV !== 'production';
