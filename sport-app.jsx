
// Main App Shell
const { useState, useEffect, useRef } = React;

const TABS = [

  { id: 'sections', label: 'Секції', icon: (active) => (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={active ? C.primary : C.textSec} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="5" r="3"/><path d="M12 8v8m-4-4h8"/><circle cx="5" cy="19" r="2"/><circle cx="19" cy="19" r="2"/><path d="M12 16l-7 3m7-3l7 3"/>
    </svg>
  )},
  { id: 'facilities', label: 'Споруди', icon: (active) => (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={active ? C.primary : C.textSec} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/><path d="M6 11h.01M6 15h.01"/>
    </svg>
  )},
  { id: 'competitions', label: 'Змагання', icon: (active) => (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={active ? C.primary : C.textSec} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M8 21h8m-4-4v4"/><path d="M5 3h14a1 1 0 0 1 1 1v5c0 4-3.5 7-8 7S4 13 4 9V4a1 1 0 0 1 1-1z"/>
    </svg>
  )},
  { id: 'dashboard', label: 'Дашборд', icon: (active) => (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={active ? C.primary : C.textSec} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="12" width="5" height="10"/><rect x="9.5" y="7" width="5" height="15"/><rect x="17" y="2" width="5" height="20"/>
    </svg>
  )},
  { id: 'more', label: 'Більше', icon: (active) => (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={active ? C.primary : C.textSec} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="5" cy="12" r="1.5" fill={active ? C.primary : C.textSec}/><circle cx="12" cy="12" r="1.5" fill={active ? C.primary : C.textSec}/><circle cx="19" cy="12" r="1.5" fill={active ? C.primary : C.textSec}/>
    </svg>
  )},
];

// MVP Release badges
const RELEASE_BADGES = {
  sections:     { label: 'Реліз 1', color: '#22C55E', bg: '#F0FDF4' },
  facilities:   { label: 'Реліз 2', color: '#1046C8', bg: '#EBF1FF' },
  competitions: { label: 'Реліз 3', color: '#D97706', bg: '#FFFBE6' },
  dashboard:    { label: 'Реліз 4', color: '#7C3AED', bg: '#F5F3FF' },
};

function SearchScreen({ navigate }) {
  const [query, setQuery] = useState('');
  const [tab, setTab] = useState('sections');

  const all = {
    sections: window.SPORT_DATA.sections,
    facilities: window.SPORT_DATA.facilities,
    competitions: window.SPORT_DATA.competitions,
  };

  const filtered = {
    sections: all.sections.filter(s => !query || s.name.toLowerCase().includes(query.toLowerCase()) || s.sport.toLowerCase().includes(query.toLowerCase())),
    facilities: all.facilities.filter(f => !query || f.name.toLowerCase().includes(query.toLowerCase()) || f.type.toLowerCase().includes(query.toLowerCase())),
    competitions: all.competitions.filter(c => !query || c.name.toLowerCase().includes(query.toLowerCase()) || c.sport.toLowerCase().includes(query.toLowerCase())),
  };

  const tabs2 = [
    { id: 'sections', label: `Секції (${filtered.sections.length})` },
    { id: 'facilities', label: `Споруди (${filtered.facilities.length})` },
    { id: 'competitions', label: `Змагання (${filtered.competitions.length})` },
  ];

  return (
    <div style={{ background: C.bg, minHeight: '100%', paddingBottom: 80 }}>
      <div style={{ background: C.card, padding: '16px 16px 0', borderBottom: `1px solid ${C.border}` }}>
        <div style={{ fontWeight: 800, fontSize: 20, color: C.text, marginBottom: 12, textAlign: 'center' }}>Пошук</div>
        <SearchBar placeholder="Секції, споруди, змагання…" value={query} onChange={setQuery} />
        <div style={{ display: 'flex', gap: 0, borderTop: `1px solid ${C.border}`, marginTop: 4 }}>
          {tabs2.map(t => (
            <button key={t.id} onClick={() => setTab(t.id)} style={{
              flex: 1, background: 'none', border: 'none', padding: '12px 4px',
              color: tab === t.id ? C.primary : C.textSec,
              fontWeight: tab === t.id ? 700 : 500, fontSize: 12,
              borderBottom: tab === t.id ? `2.5px solid ${C.primary}` : '2.5px solid transparent',
              cursor: 'pointer',
            }}>{t.label}</button>
          ))}
        </div>
      </div>
      <div style={{ padding: '12px 16px 0' }}>
        {tab === 'sections' && filtered.sections.map(s => (
          <Card key={s.id} onClick={() => navigate('sections')}>
            <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
              <span style={{ fontSize: 24 }}>{s.sportIcon}</span>
              <div>
                <div style={{ fontWeight: 600, fontSize: 13, color: C.text }}>{s.name}</div>
                <div style={{ fontSize: 12, color: C.textSec }}>{s.sport} · {s.district}</div>
              </div>
            </div>
          </Card>
        ))}
        {tab === 'facilities' && filtered.facilities.map(f => (
          <Card key={f.id} onClick={() => navigate('facilities')}>
            <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
              <span style={{ fontSize: 24 }}>{f.typeIcon}</span>
              <div>
                <div style={{ fontWeight: 600, fontSize: 13, color: C.text }}>{f.name}</div>
                <div style={{ fontSize: 12, color: C.textSec }}>{f.type} · {f.region}</div>
              </div>
            </div>
          </Card>
        ))}
        {tab === 'competitions' && filtered.competitions.map(c => (
          <Card key={c.id} onClick={() => navigate('competitions')}>
            <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
              <span style={{ fontSize: 24 }}>{c.sportIcon}</span>
              <div>
                <div style={{ fontWeight: 600, fontSize: 13, color: C.text }}>{c.name}</div>
                <div style={{ fontSize: 12, color: C.textSec }}>{c.sport} · {formatDate(c.dateStart)}</div>
              </div>
            </div>
          </Card>
        ))}
        {query && filtered[tab].length === 0 && (
          <div style={{ textAlign: 'center', padding: '40px 0', color: C.textSec }}>
            <div style={{ fontSize: 36, marginBottom: 8 }}>🔍</div>
            <div style={{ fontWeight: 600, fontSize: 15 }}>Нічого не знайдено</div>
          </div>
        )}
        {!query && (
          <div style={{ textAlign: 'center', padding: '32px 0', color: C.textSec }}>
            <div style={{ fontSize: 36, marginBottom: 8 }}>🔍</div>
            <div style={{ fontWeight: 600, fontSize: 15, marginBottom: 4 }}>Введіть запит</div>
            <div style={{ fontSize: 13 }}>Шукайте секції, споруди та змагання</div>
          </div>
        )}
      </div>
    </div>
  );
}

function App() {
  const [activeTab, setActiveTab] = useState(() => {
    try { return localStorage.getItem('ds_tab') || 'sections'; } catch { return 'sections'; }
  });
  const [tweaksVisible, setTweaksVisible] = useState(false);
  const [tweaks, setTweaks] = useState(() => {
    try { return JSON.parse(localStorage.getItem('ds_tweaks') || 'null') || TWEAK_DEFAULTS; } catch { return TWEAK_DEFAULTS; }
  });

  useEffect(() => {
    try { localStorage.setItem('ds_tab', activeTab); } catch {}
  }, [activeTab]);

  useEffect(() => {
    const handler = (e) => {
      if (e.data?.type === '__activate_edit_mode') setTweaksVisible(true);
      if (e.data?.type === '__deactivate_edit_mode') setTweaksVisible(false);
    };
    window.addEventListener('message', handler);
    window.parent.postMessage({ type: '__edit_mode_available' }, '*');
    return () => window.removeEventListener('message', handler);
  }, []);

  function applyTweak(key, val) {
    const next = { ...tweaks, [key]: val };
    setTweaks(next);
    try { localStorage.setItem('ds_tweaks', JSON.stringify(next)); } catch {}
    window.parent.postMessage({ type: '__edit_mode_set_keys', edits: { [key]: val } }, '*');
  }

  const [navCtx, setNavCtx] = useState({});

  const navigate = (tab, ctx = {}) => {
    setNavCtx(ctx);
    setActiveTab(tab);
  };

  const screenProps = { navigate, navCtx };

  const screens = {
    sections:     <SectionsScreen {...screenProps} />,
    facilities:   <FacilitiesScreen {...screenProps} />,
    competitions: <CompetitionsScreen {...screenProps} />,
    dashboard:    <DashboardScreen {...screenProps} />,
    trainers:     <TrainersScreen {...screenProps} />,
    fairsport:    <FairSportScreen {...screenProps} />,
    profile:      <ProfileScreen {...screenProps} />,
    more:         <MoreScreen {...screenProps} />,
  };

  const currentScreen = screens[activeTab] || screens.sections;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', background: C.bg, fontFamily: tweaks.font + ', system-ui, sans-serif', overflow: 'hidden', position: 'absolute', inset: 0 }}>
      {/* Status bar spacer — pushes content below the absolute status bar */}
      <div style={{ height: 59, flexShrink: 0 }} />
      {/* Screens */}
      <div style={{ flex: 1, overflowY: 'auto', overflowX: 'hidden', WebkitOverflowScrolling: 'touch', minHeight: 0 }}>
        {currentScreen}
      </div>

      {/* Tab Bar — iOS style */}
      <div style={{
        background: 'rgba(255,255,255,0.92)',
        backdropFilter: 'blur(20px)',
        WebkitBackdropFilter: 'blur(20px)',
        borderTop: `0.5px solid rgba(0,0,0,0.12)`,
        display: 'flex',
        flexDirection: 'column',
      }}>
        <div style={{ display: 'flex', paddingTop: 4 }}>
          {TABS.map(t => {
            const isActive = activeTab === t.id;
            const rb = RELEASE_BADGES[t.id];
            return (
              <button key={t.id} onClick={() => setActiveTab(t.id)}
                style={{ flex: 1, border: 'none', background: 'none', padding: '6px 2px 6px', cursor: 'pointer', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 3, position: 'relative' }}>
                {rb && (
                  <span aria-hidden="true" style={{ position: 'absolute', top: 1, right: '50%', transform: 'translateX(14px)', background: rb.bg, color: rb.color, fontSize: 9, fontWeight: 800, padding: '1px 5px', borderRadius: 5, lineHeight: 1.3, letterSpacing: 0.2 }}>{rb.label}</span>
                )}
                {t.icon(isActive)}
                <span style={{ fontSize: 11, fontWeight: isActive ? 600 : 500, color: isActive ? C.primary : C.textSec }}>{t.label}</span>
              </button>
            );
          })}
        </div>
        {/* iOS home indicator area */}
        <div style={{ height: 28, display: 'flex', alignItems: 'center', justifyContent: 'center', paddingBottom: 6 }}>
          <div style={{ width: 134, height: 5, borderRadius: 100, background: 'rgba(0,0,0,0.18)' }} />
        </div>
      </div>

      {/* Tweaks Panel */}
      {tweaksVisible && (
        <div style={{ position: 'absolute', bottom: 70, right: 12, background: C.card, borderRadius: 16, padding: 16, boxShadow: '0 4px 24px rgba(0,0,0,0.15)', zIndex: 1000, width: 200 }}>
          <div style={{ fontWeight: 700, fontSize: 14, color: C.text, marginBottom: 12 }}>Tweaks</div>
          <div style={{ fontSize: 12, color: C.textSec, marginBottom: 6 }}>Шрифт</div>
          {['Montserrat', 'Inter', 'Roboto', 'Georgia'].map(f => (
            <button key={f} onClick={() => applyTweak('font', f)} style={{
              display: 'block', width: '100%', textAlign: 'left', padding: '7px 10px', marginBottom: 4,
              background: tweaks.font === f ? C.primaryLight : C.bg,
              color: tweaks.font === f ? C.primary : C.text,
              border: 'none', borderRadius: 8, cursor: 'pointer', fontSize: 13, fontWeight: tweaks.font === f ? 700 : 400,
            }}>{f}</button>
          ))}
          <div style={{ fontSize: 12, color: C.textSec, margin: '10px 0 6px' }}>Початковий екран</div>
          {['sections', 'facilities', 'competitions', 'dashboard'].map(tab => (
            <button key={tab} onClick={() => { applyTweak('defaultTab', tab); setActiveTab(tab); }} style={{
              display: 'block', width: '100%', textAlign: 'left', padding: '7px 10px', marginBottom: 4,
              background: tweaks.defaultTab === tab ? C.primaryLight : C.bg,
              color: tweaks.defaultTab === tab ? C.primary : C.text,
              border: 'none', borderRadius: 8, cursor: 'pointer', fontSize: 12, fontWeight: tweaks.defaultTab === tab ? 700 : 400,
            }}>{TABS.find(t=>t.id===tab)?.label || tab}</button>
          ))}
        </div>
      )}

      {/* Overlay root — for bottom sheets that need to cover the tab bar */}
      <div id="app-overlay-root" style={{ position: 'absolute', inset: 0, pointerEvents: 'none', zIndex: 1500 }} />
    </div>
  );
}

const TWEAK_DEFAULTS = /*EDITMODE-BEGIN*/{"font":"Montserrat","defaultTab":"sections"}/*EDITMODE-END*/;

window.SportApp = App;
