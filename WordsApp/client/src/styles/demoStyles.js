// עיצוב זמני של מסכי הדוגמה, מבוסס על משתני העיצוב שב-theme.css (משימה 395).
// יוחלף ברכיבים המשותפים (משימה 397).
const demoStyles = {
  container: {
    // ממלא את אזור התוכן שמתחת ל-Header. רקע המחברת מגיע מ-body, כך שהנקודות רציפות בכל הדף.
    minHeight: 'calc(100vh - var(--header-height))',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    paddingBlock: 'var(--space-6)',
    fontFamily: 'var(--font-body)',
    direction: 'rtl',
  },
  card: {
    // פס "לשונית" בראש הכרטיס: שלושה מקטעים אחידים (עצירות חדות, לא מעבר צבע).
    // background-origin: border-box כדי שהפס יכסה גם את הגבול העליון וייחתך לפי הפינות המעוגלות.
    backgroundColor: 'var(--color-surface)',
    backgroundImage:
      'linear-gradient(to right, var(--color-primary) 0 33.333%, var(--color-celebrate) 33.333% 66.666%, var(--color-accent) 66.666% 100%)',
    backgroundSize: '100% 6px',
    backgroundRepeat: 'no-repeat',
    backgroundPosition: 'top',
    backgroundOrigin: 'border-box',
    padding: 'var(--space-6)',
    border: 'var(--border-thin) solid var(--color-line)',
    borderRadius: 'var(--radius-lg)',
    boxShadow: 'var(--shadow-card)',
    width: '100%',
    maxWidth: '360px',
    display: 'flex',
    flexDirection: 'column',
    gap: 'var(--space-3)',
  },
  title: {
    textAlign: 'center',
    color: 'var(--color-ink)',
    fontFamily: 'var(--font-heading)',
    fontWeight: 400,
    marginBottom: 'var(--space-2)',
    alignSelf: 'center', // כדי שקו הגל יהיה ברוחב הטקסט וממורכז מתחתיו
  },
  input: {
    padding: 'var(--space-3)',
    borderRadius: 'var(--radius-md)',
    border: '2px solid var(--color-line-strong)',
    background: 'var(--color-paper)',
    color: 'var(--color-ink)',
    fontFamily: 'var(--font-body)',
    fontSize: 'var(--text-base)',
    textAlign: 'right',
  },
  button: {
    padding: 'var(--space-3)',
    background: 'var(--color-primary)',
    color: 'var(--color-on-dark)',
    border: 'none',
    borderBottom: 'var(--ledge) solid var(--color-primary-ledge)',
    borderRadius: 'var(--radius-md)',
    fontFamily: 'var(--font-body)',
    fontSize: 'var(--text-base)',
    fontWeight: 500,
    cursor: 'pointer',
    marginTop: 'var(--space-1)',
  },
  tagWrapper: {
    textAlign: 'center',
  },
  tag: {
    display: 'inline-block',
    padding: 'var(--space-1) var(--space-3)',
    background: 'var(--color-celebrate-soft)',
    color: 'var(--color-celebrate-ink)',
    borderRadius: 'var(--radius-sm)',
    fontSize: 'var(--text-sm)',
    fontWeight: 500,
  },
  link: {
    textAlign: 'center',
    color: 'var(--color-primary)',
  },
};

export default demoStyles;
