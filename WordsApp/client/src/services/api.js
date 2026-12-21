import { SERVER_URL } from '../config';

// פונקציה אחת לכל הבקשות לשרת.
// מחזירה את תשובת השרת, או זורקת שגיאה עם הודעה שאפשר להציג למשתמש.
export async function apiRequest(path, { method = 'GET', body } = {}) {
  let response;
  try {
    response = await fetch(`${SERVER_URL}${path}`, {
      method,
      headers: body ? { 'Content-Type': 'application/json' } : undefined,
      body: body ? JSON.stringify(body) : undefined,
    });
  } catch (err) {
    throw new Error('לא ניתן להתחבר לשרת');
  }

  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    throw new Error(data.detail || 'אירעה שגיאה');
  }
  return data;
}
