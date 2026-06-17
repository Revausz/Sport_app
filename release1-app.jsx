// R1App — standalone shell for Реліз 1 prototype
// Tab 1 = real SectionsScreen, Tabs 2-4 = preview placeholder screens.

const { useState: useStateApp, useEffect: useEffectApp } = React;

// Форма збору відгуків з R1.
// TODO: розробнику — заміни на реальний URL Google Forms (формат https://forms.gle/… або https://docs.google.com/forms/…).
const FEEDBACK_FORM_URL = 'https://docs.google.com/forms/d/e/1FAIpQLSeZ-REPLACE-WITH-REAL-FORM-ID/viewform';

function openFeedbackForm() {
  try {
    window.open(FEEDBACK_FORM_URL, '_blank', 'noopener,noreferrer');
  } catch (e) {
    // в iframe-прев'ю може бути заблоковано — фолбек в батьківське вікно
    try { window.top.location.href = FEEDBACK_FORM_URL; } catch (_) {}
  }
}

// Банер-нагадування над списком секцій — продає сенс відгуку.
function R1FeedbackBanner({ onAction }) {
  const [dismissed, setDismissed] = useStateApp(() => {
    try { return localStorage.getItem('r1_banner_dismissed') === '1'; } catch (e) { return false; }
  });
  if (dismissed) return null;
  function dismiss(e) {
    e.stopPropagation();
    setDismissed(true);
    try { localStorage.setItem('r1_banner_dismissed', '1'); } catch (_) {}
  }
  return (
    <div role="region" aria-label="Запрошення лишити відгук" style={{
      margin: '10px 12px 0',
      borderRadius: 14,
      background: 'linear-gradient(125deg, #FEF9D7 0%, #FFFBE6 100%)',
      border: '1px solid #F5C51855',
      padding: '12px 12px 12px 14px',
      display: 'flex', gap: 12, alignItems: 'center',
      position: 'relative',
    }}>
      <div aria-hidden="true" style={{
        width: 40, height: 40, borderRadius: 10, flexShrink: 0,
        background: '#FBBF24', color: '#fff',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        fontSize: 20,
      }}>🧪</div>
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ fontWeight: 800, fontSize: 13, color: '#7C4A00', marginBottom: 1, letterSpacing: -0.1 }}>
          Реліз 1 · бета-версія
        </div>
        <div style={{ fontSize: 11.5, color: '#92680A', lineHeight: 1.4 }}>
          Ваш відгук формує наступні релізи — секції, споруди, змагання.
        </div>
      </div>
      <button onClick={onAction} type="button" style={{
        background: '#92680A', color: '#fff',
        border: 'none', borderRadius: 10,
        padding: '0 12px', height: 36, fontWeight: 700, fontSize: 12,
        cursor: 'pointer', fontFamily: 'inherit', whiteSpace: 'nowrap',
        flexShrink: 0,
      }}>Залишити →</button>
      <button onClick={dismiss} type="button" aria-label="Сховати банер" style={{
        position: 'absolute', top: 6, right: 6,
        width: 22, height: 22, borderRadius: '50%',
        background: 'rgba(146,104,10,0.12)', border: 'none', cursor: 'pointer',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        padding: 0,
      }}>
        <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="#92680A" strokeWidth="3" strokeLinecap="round" aria-hidden="true">
          <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
        </svg>
      </button>
    </div>
  );
}

const R1_TABS = [
  { id: 'sections', label: 'Секції', release: 1, icon: (active) => (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={active ? C.primary : C.textSec} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="12" cy="5" r="3"/><path d="M12 8v8m-4-4h8"/><circle cx="5" cy="19" r="2"/><circle cx="19" cy="19" r="2"/><path d="M12 16l-7 3m7-3l7 3"/>
    </svg>
  )},
  { id: 'facilities', label: 'Споруди', release: 2, icon: (active) => (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={active ? C.primary : C.textSec} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/><path d="M6 11h.01M6 15h.01"/>
    </svg>
  )},
  { id: 'competitions', label: 'Змагання', release: 3, icon: (active) => (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={active ? C.primary : C.textSec} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M8 21h8m-4-4v4"/><path d="M5 3h14a1 1 0 0 1 1 1v5c0 4-3.5 7-8 7S4 13 4 9V4a1 1 0 0 1 1-1z"/>
    </svg>
  )},
  { id: 'dashboard', label: 'Дашборд', release: 4, icon: (active) => (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={active ? C.primary : C.textSec} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="2" y="12" width="5" height="10"/><rect x="9.5" y="7" width="5" height="15"/><rect x="17" y="2" width="5" height="20"/>
    </svg>
  )},
];

// Quick "available now" badge for tab 1, "Скоро" dot for the rest
function TabReleaseMark({ release, isAvailable }) {
  if (isAvailable) {
    return (
      <span aria-hidden="true" style={{
        position: 'absolute', top: 0, right: '50%', transform: 'translateX(14px)',
        background: '#DCFCE7', color: '#0E8442',
        fontSize: 9, fontWeight: 800, padding: '1px 5px', borderRadius: 5,
        lineHeight: 1.3, letterSpacing: 0.2,
      }}>Готово</span>
    );
  }
  return (
    <span aria-hidden="true" style={{
      position: 'absolute', top: 1, right: '50%', transform: 'translateX(14px)',
      background: '#FEF3D7', color: '#92680A',
      fontSize: 9, fontWeight: 800, padding: '1px 5px', borderRadius: 5,
      lineHeight: 1.3, letterSpacing: 0.2,
    }}>Скоро</span>
  );
}

function R1App() {
  const [activeTab, setActiveTab] = useStateApp('sections');

  // SectionsScreen calls navigate('profile') and navigate('trainers', ctx).
  // In R1 prototype we don't ship those — surface a friendly toast instead.
  const [toast, setToast] = useStateApp(null);
  useEffectApp(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(null), 2600);
    return () => clearTimeout(t);
  }, [toast]);

  const navigate = (tab, ctx) => {
    if (tab === 'sections' || tab === 'facilities' || tab === 'competitions' || tab === 'dashboard') {
      setActiveTab(tab);
      return;
    }
    // profile / trainers / fairsport / more — out of R1 scope
    const labels = {
      profile: 'Особистий кабінет',
      trainers: 'Профіль тренера',
      fairsport: 'FairSport',
      more: 'Додаткові модулі',
    };
    setToast(labels[tab] || 'Розділ доступний у наступних релізах');
  };

  let screen;
  if (activeTab === 'sections') {
    screen = (
      <SectionsScreen
        navigate={navigate}
        navCtx={{}}
        headerRightAction={{
          onClick: openFeedbackForm,
          ariaLabel: 'Залишити відгук розробникам',
          label: 'Відгук',
          background: '#FEF3D7',
          color: '#92680A',
          border: '1.5px solid #F5C51840',
          indicator: true,
          icon: (
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#92680A" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/>
            </svg>
          ),
        }}
      />
    );
  } else if (activeTab === 'facilities') {
    screen = <FacilitiesPreviewScreen onNavigate={navigate} />;
  } else if (activeTab === 'competitions') {
    screen = <CompetitionsPreviewScreen onNavigate={navigate} />;
  } else if (activeTab === 'dashboard') {
    screen = <DashboardPreviewScreen onNavigate={navigate} />;
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', background: C.bg, fontFamily: 'Montserrat, system-ui, sans-serif', overflow: 'hidden', position: 'absolute', inset: 0 }}>
      {/* Status bar spacer */}
      <div style={{ height: 59, flexShrink: 0 }} aria-hidden="true" />

      {/* Screens */}
      <div style={{ flex: 1, overflowY: 'auto', overflowX: 'hidden', WebkitOverflowScrolling: 'touch', minHeight: 0 }}>
        {screen}
      </div>

      {/* Tab Bar */}
      <nav aria-label="Основна навігація" style={{
        background: 'rgba(255,255,255,0.92)',
        backdropFilter: 'blur(20px)',
        WebkitBackdropFilter: 'blur(20px)',
        borderTop: `0.5px solid rgba(0,0,0,0.12)`,
        display: 'flex', flexDirection: 'column',
      }}>
        <div style={{ display: 'flex', paddingTop: 4 }}>
          {R1_TABS.map(t => {
            const isActive = activeTab === t.id;
            const isAvailable = t.release === 1;
            return (
              <button
                key={t.id}
                onClick={() => setActiveTab(t.id)}
                aria-current={isActive ? 'page' : undefined}
                aria-label={`${t.label}${isAvailable ? '' : ', буде доступно у наступному релізі'}`}
                style={{ flex: 1, border: 'none', background: 'none', padding: '6px 2px 6px', cursor: 'pointer', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 3, position: 'relative', minHeight: 56, fontFamily: 'inherit' }}>
                <TabReleaseMark release={t.release} isAvailable={isAvailable} />
                <span style={{ opacity: isAvailable ? 1 : 0.7 }}>{t.icon(isActive)}</span>
                <span style={{ fontSize: 11, fontWeight: isActive ? 600 : 500, color: isActive ? C.primary : C.textSec, opacity: isAvailable ? 1 : 0.8 }}>{t.label}</span>
              </button>
            );
          })}
        </div>
        {/* iOS home indicator */}
        <div style={{ height: 28, display: 'flex', alignItems: 'center', justifyContent: 'center', paddingBottom: 6 }}>
          <div aria-hidden="true" style={{ width: 134, height: 5, borderRadius: 100, background: 'rgba(0,0,0,0.18)' }} />
        </div>
      </nav>

      {/* Overlay root */}
      <div id="app-overlay-root" style={{ position: 'absolute', inset: 0, pointerEvents: 'none', zIndex: 1500 }} />

      {/* Toast for out-of-scope navigation */}
      {toast && (
        <div role="status" aria-live="polite" style={{
          position: 'absolute', left: '50%', bottom: 100, transform: 'translateX(-50%)',
          background: 'rgba(26,43,95,0.95)', color: '#fff',
          padding: '11px 18px', borderRadius: 12, fontSize: 13, fontWeight: 600,
          boxShadow: '0 6px 20px rgba(0,0,0,0.25)', zIndex: 2000,
          maxWidth: 320, textAlign: 'center', lineHeight: 1.4,
          animation: 'r1ToastIn 0.25s ease-out',
        }}>
          <div style={{ fontSize: 11, fontWeight: 700, color: '#FBBF24', letterSpacing: 0.4, marginBottom: 2, textTransform: 'uppercase' }}>Поза релізом 1</div>
          {toast} · буде в наступному релізі
        </div>
      )}

      <style>{`
        @keyframes r1ToastIn { from { opacity: 0; transform: translate(-50%, 8px); } to { opacity: 1; transform: translate(-50%, 0); } }
      `}</style>
    </div>
  );
}

window.R1App = R1App;