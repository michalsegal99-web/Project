// עיצוב זמני של מסכי הדוגמה, מבוסס על משתני העיצוב שב-theme.css (משימה 395).
// כפתורים, שדות והודעות כבר מגיעים מהרכיבים המשותפים ב-components/ui (משימה 397).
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
    // הפס יושב בתוך גבול הדיו (padding-box), ונחתך לפי הפינות הפנימיות.
    backgroundColor: 'var(--card-bg)',
    backgroundImage: 'var(--tab-strip-image)',
    backgroundSize: '100% var(--tab-strip-height)',
    backgroundRepeat: 'no-repeat',
    backgroundPosition: 'top',
    backgroundOrigin: 'padding-box',
    backgroundClip: 'padding-box',
    padding: 'var(--space-6)',
    border: 'var(--card-border)',
    borderRadius: 'var(--card-radius)',
    boxShadow: 'var(--card-shadow)',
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
