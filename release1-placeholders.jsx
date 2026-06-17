// Coming-Soon placeholder screens for Releases 2-4 (Реліз 1 прототип)
// Кожен екран продає майбутню фічу: ілюстрація + опис + список можливостей + CTA.

const { useState: useStateR1 } = React;

// ── Shared layout for "coming soon" screens ────────────────────────────────────

function ComingSoonScreen({
  release, releaseLabel, eta, accent, accentDark, illustration,
  title, subtitle, features, ctaText, footnote, onNavigate
}) {
  const [subscribed, setSubscribed] = useStateR1(false);

  return (
    <div style={{ background: C.bg, height: '100%', display: 'flex', flexDirection: 'column' }}>
      {/* Sticky bar with release badge */}
      <header style={{
        background: C.card, borderBottom: `1px solid ${C.border}`,
        padding: '12px 16px', display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        flexShrink: 0,
      }}>
        <span style={{
          fontSize: 11, fontWeight: 700, letterSpacing: 0.6, textTransform: 'uppercase',
          color: accent, background: `${accent}15`, padding: '5px 9px', borderRadius: 6,
        }}>{releaseLabel}</span>
        <h1 style={{ fontWeight: 800, fontSize: 18, color: C.text, letterSpacing: -0.5, margin: 0 }}>{title}</h1>
        <span style={{ fontSize: 11, fontWeight: 600, color: C.textSec, minWidth: 64, textAlign: 'right' }}>{eta}</span>
      </header>

      <main style={{ flex: 1, overflowY: 'auto', WebkitOverflowScrolling: 'touch', minHeight: 0, paddingBottom: 80 }}>
        {/* Hero with illustration */}
        <div style={{
          background: `linear-gradient(155deg, ${accent} 0%, ${accentDark} 100%)`,
          padding: '28px 22px 30px', position: 'relative', overflow: 'hidden',
        }}>
          {/* Decorative blobs */}
          <div aria-hidden="true" style={{ position: 'absolute', top: -40, right: -40, width: 160, height: 160, borderRadius: '50%', background: 'rgba(255,255,255,0.07)' }} />
          <div aria-hidden="true" style={{ position: 'absolute', bottom: -60, left: -30, width: 180, height: 180, borderRadius: '50%', background: 'rgba(255,255,255,0.05)' }} />

          {/* Coming-soon pill */}
          <div className="pulse-soft" style={{
            display: 'inline-flex', alignItems: 'center', gap: 6,
            background: 'rgba(255,255,255,0.18)', backdropFilter: 'blur(8px)',
            borderRadius: 20, padding: '5px 11px', marginBottom: 14,
            fontSize: 11, fontWeight: 700, color: '#fff', letterSpacing: 0.4,
            position: 'relative', zIndex: 1,
          }}>
            <span style={{ width: 6, height: 6, borderRadius: '50%', background: '#fff' }} aria-hidden="true" />
            СКОРО · {release}
          </div>

          {/* Illustration */}
          <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 18, position: 'relative', zIndex: 1 }}>
            {illustration}
          </div>

          <div style={{ position: 'relative', zIndex: 1 }}>
            <h2 style={{ color: '#fff', fontWeight: 800, fontSize: 22, lineHeight: 1.2, marginBottom: 8, letterSpacing: -0.3 }}>{subtitle.headline}</h2>
            <p style={{ color: 'rgba(255,255,255,0.85)', fontSize: 14, lineHeight: 1.55 }}>{subtitle.body}</p>
          </div>
        </div>

        {/* Features list */}
        <div style={{ padding: '20px 16px 0' }}>
          <h3 style={{ fontWeight: 700, fontSize: 13, color: C.textSec, textTransform: 'uppercase', letterSpacing: 0.6, marginBottom: 12 }}>
            Що буде доступно
          </h3>
          <div style={{ background: C.card, borderRadius: 16, border: `1px solid ${C.border}`, boxShadow: '0 1px 3px rgba(26,43,95,0.05)', overflow: 'hidden' }}>
            {features.map((f, i) => (
              <div key={f.title} style={{
                display: 'flex', gap: 14, padding: '14px 16px',
                borderBottom: i < features.length - 1 ? `1px solid ${C.border}` : 'none',
                alignItems: 'flex-start',
              }}>
                <div aria-hidden="true" style={{
                  width: 38, height: 38, borderRadius: 11, flexShrink: 0,
                  background: `${accent}15`, color: accent,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                }}>
                  {f.icon}
                </div>
                <div style={{ flex: 1, minWidth: 0, paddingTop: 1 }}>
                  <div style={{ fontWeight: 700, fontSize: 14, color: C.text, marginBottom: 3 }}>{f.title}</div>
                  <div style={{ fontSize: 12.5, color: C.textSec, lineHeight: 1.5 }}>{f.desc}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div style={{ padding: '20px 16px 0' }}>
          <button
            type="button"
            onClick={() => setSubscribed(s => !s)}
            aria-pressed={subscribed}
            style={{
              width: '100%', border: 'none', borderRadius: 14,
              padding: '15px 16px', fontWeight: 700, fontSize: 15,
              cursor: 'pointer', fontFamily: 'inherit',
              background: subscribed ? C.successLight : accent,
              color: subscribed ? '#166534' : '#fff',
              display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
              transition: 'all 0.2s', minHeight: 44,
            }}>
            {subscribed ? (
              <React.Fragment>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#166534" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg>
                Ви підписалися на оновлення
              </React.Fragment>
            ) : (
              <React.Fragment>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></svg>
                {ctaText}
              </React.Fragment>
            )}
          </button>
          {footnote && (
            <p style={{ fontSize: 11.5, color: C.textSec, textAlign: 'center', marginTop: 10, lineHeight: 1.5 }}>{footnote}</p>
          )}
        </div>

        {/* Bottom hint */}
        <div style={{ padding: '24px 16px 0' }}>
          <div style={{
            background: C.primaryLight, borderRadius: 12,
            padding: '12px 14px', display: 'flex', gap: 10, alignItems: 'flex-start',
          }}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke={C.primary} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: 0, marginTop: 1 }} aria-hidden="true">
              <circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/>
            </svg>
            <div style={{ fontSize: 12, color: C.primary, lineHeight: 1.5 }}>
              Поки що доступний <b onClick={() => onNavigate && onNavigate('sections')} style={{ cursor: onNavigate ? 'pointer' : 'default', textDecoration: onNavigate ? 'underline' : 'none' }}>модуль «Секції»</b>. Решта функцій з'являться поетапно протягом 2026 року.
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

// ── Illustrations (inline SVG, no external assets) ────────────────────────────

function FacilitiesIllustration() {
  return (
    <svg width="200" height="120" viewBox="0 0 200 120" aria-hidden="true">
      <defs>
        <linearGradient id="r1-fac-roof" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="rgba(255,255,255,0.95)"/>
          <stop offset="1" stopColor="rgba(255,255,255,0.7)"/>
        </linearGradient>
      </defs>
      {/* Ground */}
      <ellipse cx="100" cy="108" rx="86" ry="6" fill="rgba(255,255,255,0.12)"/>

      {/* Stadium dome */}
      <path d="M 30 90 Q 100 30 170 90 L 170 100 L 30 100 Z" fill="url(#r1-fac-roof)"/>
      <path d="M 30 90 Q 100 30 170 90" stroke="rgba(255,255,255,0.4)" strokeWidth="1.5" fill="none"/>

      {/* Field stripes */}
      <rect x="35" y="92" width="130" height="8" fill="rgba(16,70,200,0.35)" rx="1"/>
      <line x1="65" y1="92" x2="65" y2="100" stroke="rgba(255,255,255,0.5)" strokeWidth="0.8"/>
      <line x1="100" y1="92" x2="100" y2="100" stroke="rgba(255,255,255,0.5)" strokeWidth="0.8"/>
      <line x1="135" y1="92" x2="135" y2="100" stroke="rgba(255,255,255,0.5)" strokeWidth="0.8"/>

      {/* Map pins floating */}
      <g transform="translate(48 38)">
        <path d="M 0 0 C -10 0 -14 8 -14 14 C -14 22 0 38 0 38 C 0 38 14 22 14 14 C 14 8 10 0 0 0 Z" fill="#22C55E" stroke="#fff" strokeWidth="2"/>
        <circle cx="0" cy="14" r="5" fill="#fff"/>
      </g>
      <g transform="translate(152 30)">
        <path d="M 0 0 C -8 0 -11 6 -11 11 C -11 18 0 30 0 30 C 0 30 11 18 11 11 C 11 6 8 0 0 0 Z" fill="#FBBF24" stroke="#fff" strokeWidth="2"/>
        <circle cx="0" cy="11" r="4" fill="#fff"/>
      </g>
      <g transform="translate(125 55)">
        <path d="M 0 0 C -6 0 -8 4 -8 8 C -8 14 0 22 0 22 C 0 22 8 14 8 8 C 8 4 6 0 0 0 Z" fill="#fff" stroke="#1A2B5F" strokeWidth="1.5"/>
        <circle cx="0" cy="8" r="3" fill="#1A2B5F"/>
      </g>

      {/* Dashed connector lines */}
      <path d="M 48 60 Q 90 50 125 65" stroke="rgba(255,255,255,0.4)" strokeWidth="1" strokeDasharray="2 3" fill="none"/>
      <path d="M 125 65 Q 145 50 152 50" stroke="rgba(255,255,255,0.4)" strokeWidth="1" strokeDasharray="2 3" fill="none"/>
    </svg>
  );
}

function CompetitionsIllustration() {
  return (
    <svg width="200" height="120" viewBox="0 0 200 120" aria-hidden="true">
      {/* Ground shadow */}
      <ellipse cx="100" cy="108" rx="60" ry="5" fill="rgba(255,255,255,0.15)"/>

      {/* Confetti */}
      <rect x="35" y="20" width="6" height="3" fill="#FBBF24" transform="rotate(20 38 21)"/>
      <rect x="160" y="18" width="6" height="3" fill="#FFF" transform="rotate(-30 163 19)"/>
      <rect x="50" y="40" width="5" height="3" fill="#22C55E" transform="rotate(45 52 41)"/>
      <rect x="150" y="50" width="5" height="3" fill="#FBBF24" transform="rotate(60 152 51)"/>
      <circle cx="30" cy="55" r="2" fill="#FFF"/>
      <circle cx="170" cy="70" r="2" fill="#FBBF24"/>
      <circle cx="55" cy="25" r="2" fill="#FFF"/>
      <circle cx="165" cy="35" r="2.5" fill="#22C55E"/>

      {/* Trophy */}
      <g transform="translate(100 100)">
        {/* Base */}
        <rect x="-18" y="-8" width="36" height="8" fill="#92680A" rx="1"/>
        <rect x="-22" y="-10" width="44" height="4" fill="#FBBF24" rx="1"/>
        {/* Stem */}
        <rect x="-4" y="-22" width="8" height="14" fill="#FBBF24"/>
        {/* Cup body */}
        <path d="M -20 -60 L 20 -60 L 18 -28 Q 18 -22 0 -22 Q -18 -22 -18 -28 Z"
              fill="#FBBF24" stroke="#92680A" strokeWidth="1"/>
        {/* Highlight */}
        <path d="M -14 -55 L -10 -55 L -10 -30" stroke="rgba(255,255,255,0.5)" strokeWidth="2" fill="none" strokeLinecap="round"/>
        {/* Handles */}
        <path d="M -20 -55 Q -32 -55 -32 -45 Q -32 -38 -22 -38" fill="none" stroke="#FBBF24" strokeWidth="3"/>
        <path d="M 20 -55 Q 32 -55 32 -45 Q 32 -38 22 -38" fill="none" stroke="#FBBF24" strokeWidth="3"/>
        {/* Star on trophy */}
        <path d="M 0 -50 L 2.5 -44 L 9 -43.5 L 4 -39 L 5.5 -33 L 0 -36 L -5.5 -33 L -4 -39 L -9 -43.5 L -2.5 -44 Z"
              fill="#92680A"/>
      </g>

      {/* Calendar card behind */}
      <g transform="translate(40 60)" opacity="0.85">
        <rect x="0" y="0" width="36" height="32" rx="4" fill="#fff" stroke="rgba(0,0,0,0.1)" strokeWidth="0.5"/>
        <rect x="0" y="0" width="36" height="9" rx="4" fill="#D97706"/>
        <rect x="0" y="6" width="36" height="3" fill="#D97706"/>
        <rect x="5" y="-2" width="2.5" height="6" rx="1" fill="#92680A"/>
        <rect x="28" y="-2" width="2.5" height="6" rx="1" fill="#92680A"/>
        <text x="18" y="24" textAnchor="middle" fontFamily="Montserrat" fontSize="13" fontWeight="800" fill="#1A2B5F">15</text>
      </g>

      {/* Medal floating */}
      <g transform="translate(160 75)">
        <circle r="14" fill="#FBBF24" stroke="#92680A" strokeWidth="1"/>
        <circle r="9" fill="none" stroke="#92680A" strokeWidth="0.8"/>
        <path d="M -4 -22 L 0 -14 L 4 -22 L 2 -28 L -2 -28 Z" fill="#D97706"/>
        <text y="3" textAnchor="middle" fontFamily="Montserrat" fontSize="9" fontWeight="800" fill="#92680A">1</text>
      </g>
    </svg>
  );
}

function DashboardIllustration() {
  return (
    <svg width="200" height="120" viewBox="0 0 200 120" aria-hidden="true">
      {/* Card behind */}
      <rect x="20" y="10" width="160" height="92" rx="10" fill="rgba(255,255,255,0.95)" stroke="rgba(0,0,0,0.05)"/>

      {/* Title placeholder */}
      <rect x="32" y="22" width="60" height="5" rx="1" fill="rgba(124,58,237,0.25)"/>
      <rect x="32" y="32" width="40" height="3" rx="1" fill="rgba(0,0,0,0.1)"/>

      {/* Bars */}
      <rect x="32" y="78" width="14" height="14" rx="2" fill="#7C3AED"/>
      <rect x="50" y="68" width="14" height="24" rx="2" fill="#7C3AED" opacity="0.85"/>
      <rect x="68" y="55" width="14" height="37" rx="2" fill="#7C3AED" opacity="0.7"/>
      <rect x="86" y="62" width="14" height="30" rx="2" fill="#7C3AED" opacity="0.85"/>
      <rect x="104" y="48" width="14" height="44" rx="2" fill="#7C3AED"/>

      {/* Line chart overlay */}
      <polyline points="130,80 140,68 150,72 160,55 168,60"
                fill="none" stroke="#22C55E" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
      <circle cx="130" cy="80" r="3" fill="#22C55E" stroke="#fff" strokeWidth="1.5"/>
      <circle cx="140" cy="68" r="3" fill="#22C55E" stroke="#fff" strokeWidth="1.5"/>
      <circle cx="150" cy="72" r="3" fill="#22C55E" stroke="#fff" strokeWidth="1.5"/>
      <circle cx="160" cy="55" r="3" fill="#22C55E" stroke="#fff" strokeWidth="1.5"/>
      <circle cx="168" cy="55" r="4" fill="#fff" stroke="#22C55E" strokeWidth="2"/>

      {/* Pie chart card */}
      <g transform="translate(150 28)">
        <circle r="14" fill="#EEF1FA"/>
        <path d="M 0 -14 A 14 14 0 0 1 12.12 7 L 0 0 Z" fill="#7C3AED"/>
        <path d="M 12.12 7 A 14 14 0 0 1 -12.12 7 L 0 0 Z" fill="#FBBF24"/>
        <circle r="6" fill="#fff"/>
      </g>

      {/* Floating arrow up */}
      <g transform="translate(166 96)">
        <circle r="10" fill="#22C55E"/>
        <path d="M 0 -4 L -3.5 0 L -1.5 0 L -1.5 4 L 1.5 4 L 1.5 0 L 3.5 0 Z" fill="#fff"/>
      </g>
    </svg>
  );
}

// ── Concrete screens ──────────────────────────────────────────────────────────

window.FacilitiesPreviewScreen = function FacilitiesPreviewScreen({ onNavigate }) {
  return (
    <ComingSoonScreen
      release="Реліз 2"
      releaseLabel="Реліз 2 · Споруди"
      eta="Літо 2026"
      accent="#1046C8"
      accentDark="#0A2E8A"
      illustration={<FacilitiesIllustration />}
      title="Споруди"
      subtitle={{
        headline: 'Усі спортивні споруди України на одній карті',
        body: 'Стадіони, басейни, зали, майданчики — з фотографіями, послугами, статусом верифікації Мінмолодьспорту та умовами доступності.',
      }}
      features={[
        {
          title: 'Інтерактивна карта',
          desc: 'Знайдіть споруду поруч за 3 секунди — фільтр за містом, типом, видом спорту.',
          icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="1 6 1 22 8 18 16 22 23 18 23 2 16 6 8 2"/><line x1="8" y1="2" x2="8" y2="18"/><line x1="16" y1="6" x2="16" y2="22"/></svg>,
        },
        {
          title: 'Верифіковано Мінмолодьспорту',
          desc: 'Достовірна інформація з державного реєстру — без сюрпризів на місці.',
          icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 12l2 2 4-4"/><path d="M21 12c0 5-3.5 9-9 9s-9-4-9-9 3.5-9 9-9 9 4 9 9z"/></svg>,
        },
        {
          title: 'Інклюзивна доступність',
          desc: 'Окремий фільтр об\u0027єктів, обладнаних для людей з інвалідністю.',
          icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="4" r="2"/><path d="M19 13v-2a7 7 0 0 0-14 0v2"/><path d="M5 13a5 5 0 0 0 10 0"/><path d="M9 22v-5"/></svg>,
        },
        {
          title: 'Послуги, розклад, контакти',
          desc: 'Що пропонує об\u0027єкт, коли працює, як зв\u0027язатися — все на одному екрані.',
          icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>,
        },
      ]}
      ctaText="Сповістити про запуск"
      footnote="Ви отримаєте одне push-сповіщення, коли модуль стане доступним."
      onNavigate={onNavigate}
    />
  );
};

window.CompetitionsPreviewScreen = function CompetitionsPreviewScreen({ onNavigate }) {
  return (
    <ComingSoonScreen
      release="Реліз 3"
      releaseLabel="Реліз 3 · Змагання"
      eta="Осінь 2026"
      accent="#D97706"
      accentDark="#92400E"
      illustration={<CompetitionsIllustration />}
      title="Змагання"
      subtitle={{
        headline: 'Єдиний календар спортивних подій України',
        body: 'Чемпіонати, кубки, відкриті турніри від місцевого до національного рівня — без розрізнених сайтів федерацій.',
      }}
      features={[
        {
          title: 'Один календар на всі види',
          desc: 'Футбол, плавання, легка атлетика, бокс — всі змагання в одному списку.',
          icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/><circle cx="8" cy="15" r="1.5" fill="currentColor"/><circle cx="12" cy="15" r="1.5" fill="currentColor"/></svg>,
        },
        {
          title: 'Фільтри за рангом і регіоном',
          desc: 'Чемпіонат України, Кубок, обласний турнір — обирайте за рівнем чи містом.',
          icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="4" y1="6" x2="20" y2="6"/><line x1="8" y1="12" x2="16" y2="12"/><line x1="11" y1="18" x2="13" y2="18"/></svg>,
        },
        {
          title: 'Деталі заходу і організатор',
          desc: 'Дати, місце, наказ, контакти — пряма комунікація без посередників.',
          icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="8" r="6"/><path d="M15.5 13l1.5 9-5-3-5 3 1.5-9"/></svg>,
        },
        {
          title: 'Подача заявок онлайн',
          desc: 'Після авторизації через Дія.Підпис — повноцінна електронна реєстрація.',
          icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="9" y1="15" x2="15" y2="15"/></svg>,
        },
      ]}
      ctaText="Сповістити про запуск"
      footnote="Старт прийому заявок очікується після затвердження регламенту."
      onNavigate={onNavigate}
    />
  );
};

window.DashboardPreviewScreen = function DashboardPreviewScreen({ onNavigate }) {
  return (
    <ComingSoonScreen
      release="Реліз 4"
      releaseLabel="Реліз 4 · Дашборд"
      eta="Зима 2026"
      accent="#7C3AED"
      accentDark="#4C1D95"
      illustration={<DashboardIllustration />}
      title="Дашборд"
      subtitle={{
        headline: 'Аналітика реєстрів у реальному часі',
        body: 'Прозорі цифри стану українського спорту — для громадян, журналістів, дослідників та посадових осіб.',
      }}
      features={[
        {
          title: 'Динаміка наповнення реєстрів',
          desc: 'Графік зростання секцій, споруд, спортсменів місяць у місяць.',
          icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="23 6 13.5 15.5 8.5 10.5 1 18"/><polyline points="17 6 23 6 23 12"/></svg>,
        },
        {
          title: 'Регіональна статистика',
          desc: 'Області-лідери та області, що потребують уваги — на одному екрані.',
          icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/></svg>,
        },
        {
          title: 'Статус верифікації споруд',
          desc: 'Скільки об\u0027єктів вже перевірено, скільки на верифікації — публічно і прозоро.',
          icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15.5a2.5 2.5 0 0 1-2.5 2.5h-13A2.5 2.5 0 0 1 3 15.5V12a9 9 0 0 1 18 0z"/><path d="M12 3v3"/></svg>,
        },
        {
          title: 'Експорт відкритих даних',
          desc: 'CSV/JSON для журналістських розслідувань і дослідницьких проєктів.',
          icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>,
        },
      ]}
      ctaText="Сповістити про запуск"
      footnote="Дашборд буде відкритим для всіх без авторизації."
      onNavigate={onNavigate}
    />
  );
};
