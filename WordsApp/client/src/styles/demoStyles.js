// עיצוב זמני של מסכי הדוגמה.
// יוחלף בהנחיות העיצוב (משימה 395) וברכיבים המשותפים (משימה 397).
const demoStyles = {
  container: {
    minHeight: '100vh',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    background: '#f0f2f5',
    fontFamily: 'Arial, sans-serif',
    direction: 'rtl',
  },
  card: {
    background: 'white',
    padding: '40px',
    borderRadius: '12px',
    boxShadow: '0 4px 20px rgba(0,0,0,0.1)',
    width: '360px',
    display: 'flex',
    flexDirection: 'column',
    gap: '12px',
  },
  title: {
    textAlign: 'center',
    color: '#1a1a2e',
    marginBottom: '8px',
  },
  input: {
    padding: '12px',
    borderRadius: '8px',
    border: '1px solid #ddd',
    fontSize: '16px',
    outline: 'none',
    textAlign: 'right',
  },
  button: {
    padding: '12px',
    background: '#4f46e5',
    color: 'white',
    border: 'none',
    borderRadius: '8px',
    fontSize: '16px',
    cursor: 'pointer',
    marginTop: '4px',
  },
  link: {
    textAlign: 'center',
    color: '#4f46e5',
  },
};

export default demoStyles;
