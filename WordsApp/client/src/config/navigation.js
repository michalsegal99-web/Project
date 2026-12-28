// קישורי הניווט הראשי של האתר.
// כדי להוסיף דף לתפריט מוסיפים כאן שורה אחת: { label: 'שם בתפריט', to: '/כתובת' }.
// ה-Header קורא את הרשימה הזאת, ואין צורך לשנות אותו.
import { IS_DEVELOPMENT } from '../config';

const navigation = [
  { label: 'דף הבית', to: '/' },
  { label: 'Hello', to: '/hello' },
  // דף תצוגת הרכיבים: רק בסביבת פיתוח
  ...(IS_DEVELOPMENT ? [{ label: 'רכיבים', to: '/components' }] : []),
];

export default navigation;
