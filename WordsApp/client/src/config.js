// הגדרות כלליות של הלקוח במקום אחד.
// כתובת השרת נלקחת ממשתנה סביבה אם הוגדר, ואחרת משתמשים בכתובת המקומית.
export const SERVER_URL = process.env.REACT_APP_SERVER_URL || 'http://localhost:8000';

export const APP_NAME = 'SpeechCare AI';
