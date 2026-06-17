
// Home + Sections screens
const { useState, useEffect, useRef } = React;

const C = {
  primary: '#1A2B5F',
  primaryLight: '#EEF1FA',
  yellow: '#F9C612',
  yellowLight: '#FEF9D7',
  // a11y: затемнено з #25B05B (2.82:1) → #0E8442 (5.0:1) для білого тексту на зеленому
  green: '#0E8442',
  greenLight: '#DCFCE7',
  bg: '#F0F2F5',
  card: '#FFFFFF',
  text: '#18191A',
  // a11y: затемнено з #6C7A8D (3.90:1 на bg) → #525E70 (≈5:1) для AA
  textSec: '#525E70',
  border: '#E3E8F0',
  success: '#0E8442',
  successLight: '#DCFCE7',
  // a11y: затемнено з #E04B5A (3.48:1) → #B91C1C (6.4:1 на #FDEDEF)
  danger: '#B91C1C',
  dangerLight: '#FEE7E7',
};

// ── Shared Components ──────────────────────────────────────────────────────────

window.C = C;

window.Badge = function Badge({ text, color = C.primaryLight, textColor = C.primary, size = 12 }) {
  return (
    <span style={{ background: color, color: textColor, borderRadius: 6, padding: '3px 8px', fontSize: size, fontWeight: 600, whiteSpace: 'nowrap', letterSpacing: 0.1 }}>
      {text}
    </span>
  );
};

window.Pill = function Pill({ label, active, onClick }) {
  return (
    <button onClick={onClick} style={{
      background: active ? C.primary : C.card,
      color: active ? '#fff' : C.text,
      border: `1.5px solid ${active ? C.primary : C.border}`,
      borderRadius: 8, padding: '6px 16px', fontSize: 13, fontWeight: 600,
      cursor: 'pointer', whiteSpace: 'nowrap', transition: 'all 0.15s', fontFamily: 'inherit',
    }}>{label}</button>
  );
};

window.Card = function Card({ children, onClick, style = {} }) {
  return (
    <div onClick={onClick} style={{
      background: C.card, borderRadius: 16, padding: 16,
      border: `1px solid ${C.border}`,
      boxShadow: '0 1px 3px rgba(26,43,95,0.05)',
      cursor: onClick ? 'pointer' : 'default',
      marginBottom: 10, transition: 'transform 0.12s', ...style,
    }}
    onMouseDown={e => { if(onClick) e.currentTarget.style.transform = 'scale(0.988)'; }}
    onMouseUp={e => { if(onClick) e.currentTarget.style.transform = 'scale(1)'; }}
    onMouseLeave={e => { if(onClick) e.currentTarget.style.transform = 'scale(1)'; }}
    >{children}</div>
  );
};

window.BackHeader = function BackHeader({ title, onBack, rightEl }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', padding: '10px 16px', background: 'rgba(255,255,255,0.85)', backdropFilter: 'blur(20px)', WebkitBackdropFilter: 'blur(20px)', borderBottom: `0.5px solid rgba(0,0,0,0.12)`, gap: 8, position: 'relative' }}>
      <button onClick={onBack} style={{ background: C.primaryLight, border: 'none', borderRadius: 10, width: 36, height: 36, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, zIndex: 1 }}>
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke={C.primary} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="15,18 9,12 15,6"/></svg>
      </button>
      <span style={{ position: 'absolute', left: 0, right: 0, textAlign: 'center', fontWeight: 700, fontSize: 17, color: C.text, pointerEvents: 'none', letterSpacing: -0.3 }}>{title}</span>
      <div style={{ marginLeft: 'auto', zIndex: 1 }}>{rightEl}</div>
    </div>
  );
};

window.SearchBar = function SearchBar({ placeholder, value, onChange }) {
  return (
    <div style={{ position: 'relative', marginBottom: 12 }}>
      <svg style={{ position: 'absolute', left: 14, top: '50%', transform: 'translateY(-50%)' }} width="16" height="16" viewBox="0 0 24 24" fill="none" stroke={C.textSec} strokeWidth="2" strokeLinecap="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
      <input value={value} onChange={e => onChange(e.target.value)} placeholder={placeholder}
        style={{ width: '100%', padding: '12px 14px 12px 40px', borderRadius: 12, border: `1.5px solid ${C.border}`, fontSize: 14, color: C.text, background: C.bg, outline: 'none', boxSizing: 'border-box', fontFamily: 'inherit' }}
      />
    </div>
  );
};

// ── Home Screen ────────────────────────────────────────────────────────────────

window.HomeScreen = function HomeScreen({ navigate }) {
  const news = window.SPORT_DATA.news;
  const comps = window.SPORT_DATA.competitions.slice(0, 3);

  return (
    <div style={{ background: C.bg, minHeight: '100%', paddingBottom: 80 }}>
      {/* Header — extends up behind status bar */}
      <div style={{ background: `linear-gradient(135deg, ${C.primary} 0%, #0A2E8A 100%)`, padding: '8px 16px 28px', marginTop: -59, paddingTop: 67, position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', top: -30, right: -30, width: 120, height: 120, borderRadius: '50%', background: 'rgba(255,255,255,0.05)' }} />
        <div style={{ position: 'absolute', bottom: -40, right: 20, width: 160, height: 160, borderRadius: '50%', background: 'rgba(255,255,255,0.04)' }} />
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 16 }}>
          <div>
            <div style={{ color: 'rgba(255,255,255,0.7)', fontSize: 12, marginBottom: 4 }}>Мінмолодьспорту України</div>
            <div style={{ color: '#fff', fontWeight: 800, fontSize: 20, letterSpacing: -0.5 }}>Цифровий спорт</div>
          </div>
          <div style={{ background: 'rgba(255,255,255,0.12)', borderRadius: 12, padding: '6px 10px', cursor: 'pointer' }}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></svg>
          </div>
        </div>
      </div>

      {/* Quick actions */}
      <div style={{ padding: '16px 16px 4px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 10 }}>
          {[
            { icon: '⚽', label: 'Секції', tab: 'sections' },
            { icon: '🏟', label: 'Споруди', tab: 'facilities' },
            { icon: '🏆', label: 'Змагання', tab: 'competitions' },
            { icon: '📊', label: 'Дашборд', tab: 'dashboard' },
          ].map(a => (
            <button key={a.tab} onClick={() => navigate(a.tab)} style={{
              background: C.card, border: 'none', borderRadius: 14, padding: '12px 4px',
              cursor: 'pointer', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6,
              boxShadow: '0 1px 6px rgba(16,70,200,0.07)',
            }}>
              <span style={{ fontSize: 22 }}>{a.icon}</span>
              <span style={{ fontSize: 11, fontWeight: 600, color: C.text }}>{a.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Upcoming competitions */}
      <div style={{ padding: '16px 16px 4px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
          <span style={{ fontWeight: 700, fontSize: 16, color: C.text }}>Найближчі змагання</span>
          <span onClick={() => navigate('competitions')} style={{ fontSize: 13, color: C.primary, fontWeight: 600, cursor: 'pointer' }}>Усі →</span>
        </div>
        {comps.map(c => (
          <Card key={c.id} onClick={() => navigate('competitions')}>
            <div style={{ display: 'flex', gap: 12, alignItems: 'flex-start' }}>
              <div style={{ width: 44, height: 44, background: C.primaryLight, borderRadius: 12, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 22, flexShrink: 0 }}>{c.sportIcon}</div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontWeight: 600, fontSize: 14, color: C.text, marginBottom: 3, lineHeight: 1.3 }}>{c.name}</div>
                <div style={{ fontSize: 12, color: C.textSec, marginBottom: 6 }}>{c.location}</div>
                <div style={{ display: 'flex', gap: 6, alignItems: 'center' }}>
                  <Badge text={formatDate(c.dateStart)} color={C.yellowLight} textColor="#92680A" size={11} />
                  <Badge text={c.rank} size={11} />
                </div>
              </div>
            </div>
          </Card>
        ))}
      </div>

      {/* News feed */}
      <div style={{ padding: '12px 16px 4px' }}>
        <div style={{ fontWeight: 700, fontSize: 16, color: C.text, marginBottom: 10 }}>Новини спорту</div>
        {news.map(n => (
          <Card key={n.id}>
            <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
              <div style={{ width: 44, height: 44, background: C.primaryLight, borderRadius: 12, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 22, flexShrink: 0 }}>{n.img}</div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontWeight: 600, fontSize: 13, color: C.text, lineHeight: 1.35, marginBottom: 4 }}>{n.title}</div>
                <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                  <Badge text={n.tag} size={11} />
                  <span style={{ fontSize: 11, color: C.textSec }}>{n.time}</span>
                </div>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
};

function formatDate(d) {
  const months = ['січ','лют','бер','квіт','трав','черв','лип','серп','вер','жовт','лист','груд'];
  const [y, m, day] = d.split('-');
  return `${parseInt(day)} ${months[parseInt(m)-1]}`;
}
window.formatDate = formatDate;

// ── Filter helpers ───────────────────────────────────────────────────────────

function FilterSection({ title, children }) {
  return (
    <div style={{ marginBottom: 20 }}>
      <div style={{ fontWeight: 700, fontSize: 13, color: C.textSec, textTransform: 'uppercase', letterSpacing: 0.5, marginBottom: 10 }}>{title}</div>
      {children}
    </div>
  );
}

function FilterChip({ label, active, onClick }) {
  return (
    <button onClick={onClick} style={{
      background: active ? C.primary : C.bg,
      color: active ? '#fff' : C.text,
      border: `1.5px solid ${active ? C.primary : C.border}`,
      borderRadius: 10, padding: '8px 14px', fontSize: 14, fontWeight: active ? 600 : 400,
      cursor: 'pointer', transition: 'all 0.15s', fontFamily: 'inherit',
    }}>{label}</button>
  );
}

window.StickyNavBar = function StickyNavBar({ title, navigate }) {
  return (
    <div style={{
      background: C.card, borderBottom: `1px solid ${C.border}`,
      padding: '12px 16px', display: 'flex', alignItems: 'center',
      justifyContent: 'space-between', flexShrink: 0, position: 'relative',
    }}>
      <div style={{ width: 36 }} />
      <span style={{ fontWeight: 800, fontSize: 18, color: C.text, letterSpacing: -0.5 }}>{title}</span>
      <button onClick={() => navigate('profile')} style={{
        width: 36, height: 36, borderRadius: '50%',
        background: `linear-gradient(135deg, #1A2B5F 0%, #0D1F4A 100%)`,
        border: 'none', cursor: 'pointer',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
      }}>
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
          <circle cx="12" cy="7" r="4"/>
        </svg>
      </button>
    </div>
  );
};

// ── Sections Screen ────────────────────────────────────────────────────────────

const sectionSportPhotos = {
  'Футбол': 'https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=120&h=120&fit=crop',
  'Плавання': 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=120&h=120&fit=crop',
  'Волейбол': 'https://images.unsplash.com/photo-1612872087720-bb876e2e67d1?w=120&h=120&fit=crop',
  'Карате': 'https://images.unsplash.com/photo-1555597673-b21d5c935865?w=120&h=120&fit=crop',
  'Теніс': 'https://images.unsplash.com/photo-1554068865-24cecd4e34b8?w=120&h=120&fit=crop',
  'Легка атлетика': 'https://images.unsplash.com/photo-1552674605-db6ffd4facb5?w=120&h=120&fit=crop',
  'Баскетбол': 'https://images.unsplash.com/photo-1546519638-68e109498ffc?w=120&h=120&fit=crop',
};

window.SectionsScreen = function SectionsScreen({ navigate, navCtx }) {
  const [query, setQuery] = useState('');
  const [sport, setSport] = useState('Усі');
  const [ageGroup, setAgeGroup] = useState('Усі');
  const [schedule, setSchedule] = useState('Усі');
  const [district, setDistrict] = useState('Усі');
  const [selected, setSelected] = useState(() => {
    if (navCtx && navCtx.backSectionId) {
      return window.SPORT_DATA.sections.find(s => s.id === navCtx.backSectionId) || null;
    }
    return null;
  });
  const [showFilters, setShowFilters] = useState(false);
  const [selectedCity, setCity] = useState('Усі');
  // Draft filter state (pending before Apply)
  const [draftSport, setDraftSport] = useState('Усі');
  const [draftAge, setDraftAge] = useState('Усі');
  const [draftSchedule, setDraftSchedule] = useState('Усі');

  function openFilters() {
    setDraftSport(sport); setDraftAge(ageGroup); setDraftSchedule(schedule);
    setShowFilters(true);
  }
  function applyFilters() {
    setSport(draftSport); setAgeGroup(draftAge); setSchedule(draftSchedule);
    setShowFilters(false);
  }
  function resetFilters() {
    setDraftSport('Усі'); setDraftAge('Усі'); setDraftSchedule('Усі');
  }
  const activeFilterCount = [sport, ageGroup, schedule].filter(v => v !== 'Усі').length;

  const sports = ['Усі', 'Футбол', 'Плавання', 'Волейбол', 'Карате', 'Теніс', 'Легка атлетика'];
  const allSections = window.SPORT_DATA.sections;

  const filtered = allSections.filter(s => {
    const matchQ = !query || s.name.toLowerCase().includes(query.toLowerCase()) || s.sport.toLowerCase().includes(query.toLowerCase());
    const matchS = sport === 'Усі' || s.sport === sport;
    const matchC = selectedCity === 'Усі' || s.region === selectedCity || s.address.includes(selectedCity);
    const matchA = ageGroup === 'Усі' || (
      ageGroup === 'До 7 років' ? s.ageFrom <= 7 :
      ageGroup === '7–12 років' ? s.ageTo >= 7 && s.ageFrom <= 12 :
      ageGroup === '12–18 років' ? s.ageTo >= 12 && s.ageFrom <= 18 :
      ageGroup === '18+ років' ? s.ageTo >= 18 : true
    );
    const matchSch = schedule === 'Усі' || (
      schedule === 'Будні дні' ? s.schedule.includes('Пн') || s.schedule.includes('Вт') || s.schedule.includes('Ср') || s.schedule.includes('Чт') || s.schedule.includes('Пт') :
      schedule === 'Вихідні' ? s.schedule.includes('Сб') || s.schedule.includes('Нд') :
      schedule === 'Щодня' ? s.schedule.includes('Щодня') : true
    );
    return matchQ && matchS && matchC && matchA && matchSch;
  });

  if (selected) return <SectionDetail section={selected} onBack={() => setSelected(null)} navigate={navigate} />;

  return (
    <div style={{ background: C.bg, height: '100%', display: 'flex', flexDirection: 'column', position: 'relative' }}>
      {/* iOS-style sticky nav bar — Дія style */}
      <div style={{
        background: C.card,
        borderBottom: `1px solid ${C.border}`,
        padding: '12px 16px 12px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        flexShrink: 0,
      }}>
        {/* Filter icon (left) */}
        <button onClick={openFilters} style={{
          width: 36, height: 36, borderRadius: 10,
          background: activeFilterCount > 0 ? C.primaryLight : 'transparent',
          border: 'none', cursor: 'pointer',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          position: 'relative',
        }}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke={activeFilterCount > 0 ? C.primary : C.text} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <line x1="4" y1="6" x2="20" y2="6"/>
            <line x1="8" y1="12" x2="16" y2="12"/>
            <line x1="11" y1="18" x2="13" y2="18"/>
          </svg>
          {activeFilterCount > 0 && (
            <div style={{ position: 'absolute', top: 4, right: 4, width: 8, height: 8, borderRadius: '50%', background: C.primary }} />
          )}
        </button>

        {/* Title (center) */}
        <span style={{ fontWeight: 800, fontSize: 18, color: C.text, letterSpacing: -0.5 }}>Секції</span>

        {/* Profile icon (right) */}
        <button onClick={() => navigate('profile')} style={{
          width: 36, height: 36, borderRadius: '50%',
          background: `linear-gradient(135deg, #1A2B5F 0%, #0D1F4A 100%)`,
          border: 'none', cursor: 'pointer',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontSize: 16,
        }}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
            <circle cx="12" cy="7" r="4"/>
          </svg>
        </button>
      </div>

      {/* Scrollable content */}
      <div style={{ flex: 1, overflowY: 'auto', WebkitOverflowScrolling: 'touch', minHeight: 0 }}>
        {/* Search + city filter (part of scroll) */}
        <div style={{ padding: '12px 16px 8px', background: C.card, borderBottom: `0.5px solid rgba(0,0,0,0.08)` }}>
          <SearchBar placeholder="Пошук секцій, видів спорту…" value={query} onChange={setQuery} />
          {/* Cities horizontal scroll */}
          <div style={{ display: 'flex', gap: 8, overflowX: 'auto', paddingBottom: 4, scrollbarWidth: 'none', marginTop: 4 }}>
            {['Усі','Київ','Харків','Одеса','Дніпро','Львів','Запоріжжя','Кривий Ріг','Миколаїв','Вінниця','Полтава','Чернігів','Суми','Хмельницький','Житомир','Івано-Франківськ','Тернопіль','Луцьк','Рівне','Ужгород','Черкаси','Кіровоград'].map(city => (
              <button key={city} onClick={() => setCity(city)} style={{
                background: selectedCity === city ? C.primary : C.bg,
                color: selectedCity === city ? '#fff' : C.textSec,
                border: `1.5px solid ${selectedCity === city ? C.primary : C.border}`,
                borderRadius: 20, padding: '5px 14px', fontSize: 13, fontWeight: 500,
                cursor: 'pointer', whiteSpace: 'nowrap', flexShrink: 0, transition: 'all 0.15s',
              }}>{city}</button>
            ))}
          </div>
        </div>

        <div style={{ padding: '12px 16px 0' }}>
          <div style={{ fontSize: 13, color: C.textSec, marginBottom: 10 }}>Знайдено: <b style={{ color: C.text }}>{filtered.length}</b> секцій</div>
          {filtered.map(s => (
            <Card key={s.id} onClick={() => setSelected(s)}>
              <div style={{ display: 'flex', gap: 12 }}>
                <div style={{ width: 64, height: 64, borderRadius: 14, overflow: 'hidden', flexShrink: 0, background: C.primaryLight }}>
                  {(s.coverPhoto || sectionSportPhotos[s.sport])
                    ? <img src={s.coverPhoto || sectionSportPhotos[s.sport]} alt={s.sport} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                    : <div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 28 }}>{s.sportIcon}</div>
                  }
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontWeight: 700, fontSize: 14, color: C.text, marginBottom: 2 }}>{s.name}</div>
                  <div style={{ fontSize: 12, color: C.textSec, marginBottom: 6 }}><b>{s.region}</b> · {s.address.replace(`, ${s.region}`, '')}</div>
                  <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', marginBottom: 4 }}>
                    <Badge text={s.sport} />
                    <Badge text={`${s.price} грн/міс`} color={C.yellowLight} textColor="#92680A" />
                  </div>
                  <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                    <Badge text={`${s.ageFrom}–${s.ageTo} р`} color="#F3F4F6" textColor={C.textSec} />
                    {s.enrollOpen
                      ? <Badge text="Набір відкрито" color={C.successLight} textColor="#166534" />
                      : <Badge text="Набір закрито" color={C.dangerLight} textColor="#991B1B" />}
                  </div>
                </div>
              </div>
            </Card>
          ))}
          {filtered.length === 0 && (
            <div style={{ textAlign: 'center', padding: '40px 0', color: C.textSec }}>
              <div style={{ fontSize: 40, marginBottom: 8 }}>🔍</div>
              <div style={{ fontWeight: 600, fontSize: 15 }}>Нічого не знайдено</div>
              <div style={{ fontSize: 13 }}>Спробуйте змінити фільтри</div>
            </div>
          )}
        </div>
      </div>

      {/* Filter Bottom Sheet — portaled to overlay root so it covers the tab bar */}
      {showFilters && ReactDOM.createPortal(
        <div style={{ position: 'absolute', inset: 0, pointerEvents: 'auto' }}>
          <div onClick={() => setShowFilters(false)} style={{ position: 'absolute', inset: 0, background: 'rgba(0,0,0,0.4)', backdropFilter: 'blur(2px)' }} />
          <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, background: C.card, borderRadius: '20px 20px 0 0', boxShadow: '0 -4px 32px rgba(0,0,0,0.18)', animation: 'slideUp 0.28s cubic-bezier(0.32,0.72,0,1)' }}>
            <div style={{ display: 'flex', justifyContent: 'center', paddingTop: 10, paddingBottom: 6 }}>
              <div style={{ width: 36, height: 4, borderRadius: 2, background: 'rgba(0,0,0,0.12)' }} />
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '4px 20px 12px' }}>
              <button onClick={resetFilters} style={{ background: 'none', border: 'none', fontSize: 15, color: C.primary, cursor: 'pointer', fontWeight: 500, fontFamily: 'inherit' }}>Скинути</button>
              <span style={{ fontWeight: 700, fontSize: 16, color: C.text }}>Фільтри</span>
              <button onClick={() => setShowFilters(false)} style={{ width: 30, height: 30, borderRadius: '50%', background: 'rgba(0,0,0,0.08)', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke={C.text} strokeWidth="2.5" strokeLinecap="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
              </button>
            </div>
            <div style={{ padding: '0 20px', overflowY: 'auto', maxHeight: 380 }}>
              <FilterSection title="Вид спорту">
                <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                  {['Усі','Футбол','Плавання','Волейбол','Карате','Теніс','Легка атлетика','Бокс','Баскетбол','Боротьба','Гімнастика','Пінг-понг'].map(s => (
                    <FilterChip key={s} label={s} active={draftSport === s} onClick={() => setDraftSport(s)} />
                  ))}
                </div>
              </FilterSection>
              <FilterSection title="Вікова група">
                <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                  {['Усі','До 7 років','7–12 років','12–18 років','18+ років'].map(a => (
                    <FilterChip key={a} label={a} active={draftAge === a} onClick={() => setDraftAge(a)} />
                  ))}
                </div>
              </FilterSection>
              <FilterSection title="Розклад">
                <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                  {['Усі','Будні дні','Вихідні','Щодня'].map(d => (
                    <FilterChip key={d} label={d} active={draftSchedule === d} onClick={() => setDraftSchedule(d)} />
                  ))}
                </div>
              </FilterSection>
            </div>
            <div style={{ padding: '16px 20px 28px' }}>
              <button onClick={applyFilters} style={{ width: '100%', background: C.primary, color: '#fff', border: 'none', borderRadius: 14, padding: '16px', fontWeight: 700, fontSize: 16, cursor: 'pointer', fontFamily: 'inherit' }}>
                Застосувати фільтри{[draftSport !== 'Усі', draftAge !== 'Усі', draftSchedule !== 'Усі'].filter(Boolean).length > 0 ? ` (${[draftSport !== 'Усі', draftAge !== 'Усі', draftSchedule !== 'Усі'].filter(Boolean).length})` : ''}
              </button>
            </div>
          </div>
          <style>{`@keyframes slideUp { from { transform: translateY(100%); } to { transform: translateY(0); } }`}</style>
        </div>,
        document.getElementById('app-overlay-root') || document.body
      )}
    </div>
  );
};

// ── Section Detail ─────────────────────────────────────────────────────────────

function SectionDetail({ section: s, onBack, navigate }) {
  const fillPct = Math.round((s.current / s.maxParticipants) * 100);
  const [lightbox, setLightbox] = useState(null); // index of open photo
  const [showMap, setShowMap] = useState(null); // null | {address, lat, lng, label}

  if (showMap) return <SectionMapScreen section={s} location={showMap} onBack={() => setShowMap(null)} />;

  // Multi-location helpers
  const hasMultiLoc = Array.isArray(s.locations) && s.locations.length > 1;
  const locById = (id) => (s.locations || []).find(l => l.id === id);
  const DAY_CODES = ['Нд','Пн','Вт','Ср','Чт','Пт','Сб'];
  const today = DAY_CODES[new Date().getDay()];
  const openMapForLoc = (loc) => setShowMap({ address: loc.address, lat: loc.lat, lng: loc.lng, label: loc.label });
  const openMapDefault = () => setShowMap({ address: s.address, lat: s.lat, lng: s.lng, label: s.name });

  const sportPhotos = {
    'Футбол': 'https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=800&h=340&fit=crop',
    'Плавання': 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=800&h=340&fit=crop',
    'Волейбол': 'https://images.unsplash.com/photo-1612872087720-bb876e2e67d1?w=800&h=340&fit=crop',
    'Карате': 'https://images.unsplash.com/photo-1555597673-b21d5c935865?w=800&h=340&fit=crop',
    'Теніс': 'https://images.unsplash.com/photo-1554068865-24cecd4e34b8?w=800&h=340&fit=crop',
    'Легка атлетика': 'https://images.unsplash.com/photo-1552674605-db6ffd4facb5?w=800&h=340&fit=crop',
    'Баскетбол': 'https://images.unsplash.com/photo-1546519638-68e109498ffc?w=800&h=340&fit=crop',
  };
  const photo = s.coverPhoto || sportPhotos[s.sport];

  const galleryPhotos = {
    'Футбол': [
      'https://images.unsplash.com/photo-1431324155629-1a6deb1dec8d?w=300&h=200&fit=crop',
      'https://images.unsplash.com/photo-1529900748604-07564a03e7a6?w=300&h=200&fit=crop',
      'https://images.unsplash.com/photo-1508098682722-e99c43a406b2?w=300&h=200&fit=crop',
      'https://images.unsplash.com/photo-1553778263-73a83bab9b0c?w=300&h=200&fit=crop',
    ],
    'Плавання': [
      'https://images.unsplash.com/photo-1530549387789-4c1017266635?w=300&h=200&fit=crop',
      'https://images.unsplash.com/photo-1560090995-01632a28895b?w=300&h=200&fit=crop',
      'https://images.unsplash.com/photo-1519315901367-f34ff9154487?w=300&h=200&fit=crop',
    ],
    'Волейбол': [
      'https://images.unsplash.com/photo-1547347298-4074fc3086f0?w=300&h=200&fit=crop',
      'https://images.unsplash.com/photo-1592656094267-764a45160876?w=300&h=200&fit=crop',
      'https://images.unsplash.com/photo-1594623274890-6b45ce7cf44a?w=300&h=200&fit=crop',
    ],
    'Карате': [
      'https://images.unsplash.com/photo-1565992441121-4367a2462c47?w=300&h=200&fit=crop',
      'https://images.unsplash.com/photo-1547941126-3d5322b218b0?w=300&h=200&fit=crop',
      'https://images.unsplash.com/photo-1574680178050-55c6a6a96e0a?w=300&h=200&fit=crop',
    ],
    'Теніс': [
      'https://images.unsplash.com/photo-1595435934249-5df7ed86e1c0?w=300&h=200&fit=crop',
      'https://images.unsplash.com/photo-1542144582-1ba00456b5e3?w=300&h=200&fit=crop',
      'https://images.unsplash.com/photo-1622163642998-1ea32b0bbc67?w=300&h=200&fit=crop',
    ],
    'Легка атлетика': [
      'https://images.unsplash.com/photo-1552674605-db6ffd4facb5?w=300&h=200&fit=crop',
      'https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=300&h=200&fit=crop',
      'https://images.unsplash.com/photo-1486218119243-13301179e14d?w=300&h=200&fit=crop',
    ],
    'Баскетбол': [
      'https://images.unsplash.com/photo-1574623452334-1e0ac2b3ccb4?w=300&h=200&fit=crop',
      'https://images.unsplash.com/photo-1518224172056-eed51d020aae?w=300&h=200&fit=crop',
      'https://images.unsplash.com/photo-1519861531473-9200262188bf?w=300&h=200&fit=crop',
      'https://images.unsplash.com/photo-1504450758481-7338eba7524a?w=300&h=200&fit=crop',
    ],
  };
  const gallery = (Array.isArray(s.galleryPhotos) && s.galleryPhotos.length > 0) ? s.galleryPhotos : (galleryPhotos[s.sport] || []);

  return (
    <div style={{ background: C.bg, height: '100%', display: 'flex', flexDirection: 'column', position: 'relative' }}>
      <BackHeader title="Картка секції" onBack={onBack} rightEl={
        <a href={`tel:${s.contacts}`} style={{ width: 36, height: 36, borderRadius: 10, background: C.successLight, border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', textDecoration: 'none', flexShrink: 0 }}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke={C.success} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.6 1.26h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 8.86a16 16 0 0 0 6.29 6.29l1.87-1.87a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/>
          </svg>
        </a>
      } />
      <div style={{ flex: 1, overflowY: 'auto', WebkitOverflowScrolling: 'touch', minHeight: 0, paddingBottom: 80 }}>
      <div style={{ padding: '16px 16px 0' }}>

        {/* Photo hero */}
        <div style={{ position: 'relative', borderRadius: 20, overflow: 'hidden', marginBottom: 14, height: 180 }}>
          {photo
            ? <img src={photo} alt={s.sport} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            : <div style={{ width: '100%', height: '100%', background: `linear-gradient(135deg, ${C.primary} 0%, #0A2E8A 100%)`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 64 }}>{s.sportIcon}</div>
          }
          {/* Gradient overlay with info */}
          <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(0,0,0,0.75) 0%, rgba(0,0,0,0.1) 55%, transparent 100%)' }} />
          <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, padding: '16px' }}>
            <div style={{ fontWeight: 800, fontSize: 18, color: '#fff', marginBottom: 4, lineHeight: 1.2 }}>{s.name}</div>
            <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.8)', marginBottom: 8 }}>{s.org}</div>
            <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
              <span style={{ background: 'rgba(255,255,255,0.2)', backdropFilter: 'blur(8px)', borderRadius: 20, padding: '3px 10px', fontSize: 11, fontWeight: 600, color: '#fff' }}>{s.sport}</span>
              <span style={{ background: s.enrollOpen ? 'rgba(14,132,66,0.7)' : 'rgba(185,28,28,0.7)', backdropFilter: 'blur(8px)', borderRadius: 20, padding: '3px 10px', fontSize: 11, fontWeight: 600, color: '#fff' }}>
                {s.enrollOpen ? '✓ Набір відкрито' : '✗ Набір закрито'}
              </span>
            </div>
          </div>
        </div>

        {/* Info grid */}
        <Card>
          {[
            { icon: '📍', label: hasMultiLoc ? 'Адреси тренувань' : 'Адреса', val: s.address, openMap: !hasMultiLoc, multiLoc: hasMultiLoc },
            { icon: '🗓', label: 'Розклад', val: s.schedule, scheduleData: s.scheduleData },
            { icon: '👥', label: 'Вікова група', val: `${s.ageFrom}–${s.ageTo} років` },
            { icon: '💳', label: 'Вартість', val: `${s.price} грн / міс` },
            { icon: '📡', label: 'Формат', val: s.format },
          ].map(r => (
            <div key={r.label} onClick={r.openMap ? openMapDefault : undefined} style={{ display: 'flex', gap: 12, alignItems: 'flex-start', paddingBottom: 12, borderBottom: `1px solid ${C.border}`, marginBottom: 12, cursor: r.openMap ? 'pointer' : 'default' }}>
              <span style={{ fontSize: 18 }}>{r.icon}</span>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontSize: 11, color: C.textSec, marginBottom: 1 }}>{r.label}</div>
                {r.openMap
                  ? <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 4 }}>
                      <div style={{ fontSize: 14, fontWeight: 600, color: C.primary }}>{r.val}</div>
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke={C.textSec} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: 0 }}><polyline points="9 18 15 12 9 6"/></svg>
                    </div>
                  : r.multiLoc
                  ? <div style={{ display: 'flex', flexDirection: 'column', gap: 8, marginTop: 8, marginLeft: -30 }}>
                      {s.locations.map((loc, i) => (
                        <div key={loc.id} onClick={(e) => { e.stopPropagation(); openMapForLoc(loc); }} style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '10px 12px', background: C.bg, borderRadius: 10, border: `1px solid ${C.border}`, cursor: 'pointer' }}>
                          <div style={{ width: 22, height: 22, borderRadius: '50%', background: ['#1A2B5F','#7C3AED','#EA580C','#0891B2'][i % 4], color: '#fff', fontSize: 11, fontWeight: 800, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>{String.fromCharCode(65 + i)}</div>
                          <div style={{ flex: 1, minWidth: 0 }}>
                            <div style={{ fontSize: 13, fontWeight: 700, color: C.text, lineHeight: 1.25 }}>{loc.label}</div>
                            <div style={{ fontSize: 11, color: C.textSec, lineHeight: 1.3, marginTop: 1 }}>{loc.address}</div>
                          </div>
                          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke={C.textSec} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: 0 }}><polyline points="9 18 15 12 9 6"/></svg>
                        </div>
                      ))}
                    </div>
                  : r.scheduleData
                  ? <div style={{ display: 'flex', flexDirection: 'column', gap: 6, marginTop: 4, marginLeft: hasMultiLoc ? -30 : 0 }}>
                      {r.scheduleData.map(row => {
                        const isToday = row.day === today;
                        return (
                          <div key={row.day} style={{ display: 'flex', gap: 8, alignItems: 'flex-start', padding: '2px 0' }}>
                            <div style={{ width: 38, flexShrink: 0, paddingTop: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 2 }}>
                              <span style={isToday
                                ? { background: C.green, color: '#fff', fontWeight: 800, fontSize: 12, borderRadius: 6, padding: '3px 7px', minWidth: 28, textAlign: 'center', boxShadow: '0 1px 2px rgba(14,132,66,0.35)' }
                                : { fontWeight: 700, fontSize: 12, color: C.primary, paddingTop: 1 }
                              }>{row.day}</span>
                            </div>
                            {hasMultiLoc
                              ? <div style={{ display: 'flex', flexDirection: 'column', gap: 4, flex: 1, minWidth: 0 }}>
                                  {row.times.map((t, i) => {
                                    const timeStr = typeof t === 'string' ? t : t.time;
                                    const loc = typeof t === 'object' && t.locationId ? locById(t.locationId) : null;
                                    const locIdx = loc ? s.locations.findIndex(l => l.id === loc.id) : -1;
                                    const tState = typeof t === 'object' ? t.state : null;
                                    const isPast = tState === 'past';
                                    const isCurrent = tState === 'current';
                                    const isClickable = !!loc && !isPast;
                                    const timePillStyle = isPast
                                      ? { background: 'transparent', color: C.textSec, border: `1px dashed ${C.border}`, textDecoration: 'line-through' }
                                      : isCurrent
                                      ? { background: C.green, color: '#fff', border: 'none', boxShadow: '0 1px 2px rgba(14,132,66,0.35)' }
                                      : { background: '#fff', color: C.primary, border: `1px solid ${C.border}` };
                                    return (
                                      <div key={i} onClick={isClickable ? () => openMapForLoc(loc) : undefined} style={{ display: 'flex', gap: 8, alignItems: 'center', cursor: isClickable ? 'pointer' : 'default', opacity: isPast ? 0.7 : 1 }}>
                                        <span style={{ ...timePillStyle, borderRadius: 8, padding: '2px 8px', fontSize: 12, fontWeight: 700, whiteSpace: 'nowrap', display: 'inline-block', minWidth: 92, textAlign: 'center', flexShrink: 0 }}>{timeStr}</span>
                                        {loc && (
                                          <div style={{ display: 'flex', alignItems: 'center', gap: 5, flex: 1, minWidth: 0 }}>
                                            <div style={{ width: 16, height: 16, borderRadius: '50%', background: ['#1A2B5F','#7C3AED','#EA580C','#0891B2'][locIdx % 4], color: '#fff', fontSize: 9, fontWeight: 800, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>{String.fromCharCode(65 + locIdx)}</div>
                                            <span style={{ fontSize: 12, color: C.text, fontWeight: 500, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{loc.label}</span>
                                            <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke={C.textSec} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: 0 }}><polyline points="9 18 15 12 9 6"/></svg>
                                          </div>
                                        )}
                                      </div>
                                    );
                                  })}
                                </div>
                              : <div style={{ display: 'flex', flexWrap: 'wrap', gap: 4 }}>
                                  {row.times.map(t => {
                                    const timeStr = typeof t === 'string' ? t : t.time;
                                    const st = typeof t === 'object' ? t.state : null;
                                    const isPast = st === 'past';
                                    const isCurrent = st === 'current';
                                    const pillStyle = isPast
                                      ? { background: 'transparent', color: C.textSec, border: `1px dashed ${C.border}`, textDecoration: 'line-through', opacity: 0.7 }
                                      : isCurrent
                                      ? { background: C.green, color: '#fff', boxShadow: '0 1px 2px rgba(14,132,66,0.35)' }
                                      : { background: C.primaryLight, color: C.primary };
                                    return (
                                      <span key={timeStr} style={{ ...pillStyle, borderRadius: 8, padding: '2px 8px', fontSize: 12, fontWeight: 600 }}>{timeStr}</span>
                                    );
                                  })}
                                </div>
                            }
                          </div>
                        );
                      })}
                    </div>
                  : <div style={{ fontSize: 14, fontWeight: 600, color: C.text }}>{r.val}</div>
                }
              </div>
            </div>
          ))}
          {/* Заповненість */}
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 6 }}>
              <div style={{ fontSize: 11, color: C.textSec }}>Заповненість групи</div>
              <div style={{ fontSize: 11, fontWeight: 600, color: (s.maxParticipants - s.current) === 0 ? C.danger : C.success }}>
                {s.maxParticipants - s.current === 0 ? 'Місць немає' : `${s.maxParticipants - s.current} вільних місць`}
              </div>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
              <span style={{ fontSize: 13, color: C.text, fontWeight: 600 }}>{s.current} / {s.maxParticipants} учасників</span>
              <span style={{ fontSize: 13, color: fillPct > 80 ? C.danger : C.success, fontWeight: 700 }}>{fillPct}%</span>
            </div>
            <div style={{ background: C.border, borderRadius: 6, height: 8, overflow: 'hidden' }}>
              <div style={{ width: `${fillPct}%`, height: '100%', background: fillPct > 80 ? C.danger : C.primary, borderRadius: 6, transition: 'width 0.6s' }} />
            </div>
          </div>
        </Card>

        <Card>
          <div style={{ fontWeight: 700, fontSize: 15, color: C.text, marginBottom: 12 }}>Контакти</div>
          {/* Phone */}
          <a href={`tel:${s.contacts}`} style={{ display: 'flex', gap: 12, alignItems: 'center', padding: '10px 0', borderBottom: `1px solid ${C.border}`, textDecoration: 'none' }}>
            <div style={{ width: 36, height: 36, background: C.successLight, borderRadius: 10, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke={C.success} strokeWidth="2" strokeLinecap="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.6 1.26h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 8.86a16 16 0 0 0 6.29 6.29l1.87-1.87a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 11, color: C.textSec, marginBottom: 1 }}>Телефон</div>
              <div style={{ fontSize: 14, fontWeight: 600, color: C.primary }}>{s.contacts}</div>
            </div>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke={C.textSec} strokeWidth="2" strokeLinecap="round"><polyline points="9,18 15,12 9,6"/></svg>
          </a>
          {/* Messengers */}
          <div style={{ paddingTop: 12 }}>
            <div style={{ fontSize: 11, color: C.textSec, marginBottom: 10 }}>Месенджери</div>
            <div style={{ display: 'flex', gap: 10 }}>
              {[
                { name: 'Telegram', color: '#2AABEE', bg: '#E8F5FD', href: `https://t.me/${s.contacts.replace(/[^0-9]/g,'')}`,
                  svg: <svg viewBox="0 0 24 24" width="22" height="22" fill="#2AABEE"><path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm5.894 8.221-1.97 9.28c-.145.658-.537.818-1.084.508l-3-2.21-1.447 1.394c-.16.16-.295.295-.605.295l.213-3.053 5.56-5.023c.242-.213-.054-.333-.373-.12L7.17 13.67l-2.96-.924c-.643-.204-.657-.643.136-.953l11.57-4.461c.537-.194 1.006.131.978.889z"/></svg>
                },
                { name: 'Viber', color: '#7360F2', bg: '#F0EFFE', href: `viber://chat?number=${s.contacts.replace(/[^0-9]/g,'')}`,
                  svg: <svg viewBox="0 0 24 24" width="22" height="22" fill="#7360F2"><path d="M11.985 0h.015C15.08 0 17.37.862 19.01 2.487 20.64 4.1 21.5 6.37 21.5 9.42v.01c0 3.47-1.01 5.9-3.07 7.44-.9.66-1.96 1.09-3.17 1.29v2.54c0 .28-.16.54-.41.66a.73.73 0 0 1-.76-.07l-2.64-2.2c-.27.01-.54.02-.82.02-3.06 0-5.34-.86-6.97-2.49C2.86 15.02 2 12.75 2 9.44v-.02C2 6.38 2.86 4.1 4.5 2.49 6.13.87 8.42 0 11.49 0h.495zm.015 1.5h-.495C8.84 1.5 6.88 2.24 5.54 3.56 4.2 4.88 3.5 6.83 3.5 9.42v.02c0 2.96.73 5.06 2.22 6.52 1.43 1.4 3.53 2.15 6.28 2.15.38 0 .75-.01 1.11-.04a.75.75 0 0 1 .5.17l2.04 1.7v-1.72a.75.75 0 0 1 .65-.74c1.21-.17 2.26-.57 3.12-1.2 1.73-1.28 2.58-3.41 2.58-6.6v-.01c0-2.59-.7-4.54-2.04-5.86C18.64 2.23 16.66 1.5 14 1.5zM8.5 7.25a.75.75 0 0 1 .75.75v5a.75.75 0 0 1-1.5 0V8a.75.75 0 0 1 .75-.75zm3.5 0a.75.75 0 0 1 .75.75v5a.75.75 0 0 1-1.5 0V8a.75.75 0 0 1 .75-.75zm3.5 0a.75.75 0 0 1 .75.75v5a.75.75 0 0 1-1.5 0V8a.75.75 0 0 1 .75-.75z"/></svg>
                },
                { name: 'WhatsApp', color: '#25D366', bg: '#E8FDF0', href: `https://wa.me/${s.contacts.replace(/[^0-9+]/g,'')}`,
                  svg: <svg viewBox="0 0 24 24" width="22" height="22" fill="#25D366"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413z"/></svg>
                },
              ].map(m => (
                <a key={m.name} href={m.href} style={{ flex: 1, background: m.bg, borderRadius: 12, padding: '10px 6px', textAlign: 'center', textDecoration: 'none', display: 'block' }}>
                  <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 4 }}>{m.svg}</div>
                  <div style={{ fontSize: 11, fontWeight: 600, color: m.color }}>{m.name}</div>
                </a>
              ))}
            </div>
          </div>
        </Card>

        {/* Gallery */}
        {gallery.length > 0 && (
          <Card style={{ padding: '14px 0 4px' }}>
            <div style={{ fontWeight: 700, fontSize: 15, color: C.text, marginBottom: 10, paddingLeft: 16 }}>Фотогалерея</div>
            <div style={{ display: 'flex', gap: 10, overflowX: 'auto', paddingLeft: 16, paddingRight: 16, paddingBottom: 10, scrollbarWidth: 'none' }}>
              {gallery.map((url, i) => (
                <div key={i} onClick={() => setLightbox(i)} style={{ width: 160, height: 110, borderRadius: 12, overflow: 'hidden', flexShrink: 0, cursor: 'pointer' }}>
                  <img src={url} alt={`Фото ${i+1}`} style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.2s' }}
                    onMouseEnter={e => e.target.style.transform='scale(1.05)'}
                    onMouseLeave={e => e.target.style.transform='scale(1)'}
                  />
                </div>
              ))}
            </div>
          </Card>
        )}

        {/* Coach(es) */}
        {Array.isArray(s.coaches) && s.coaches.length > 0 ? (
          <Card>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
              <div style={{ fontWeight: 700, fontSize: 15, color: C.text }}>Команда тренерів</div>
              <div style={{ fontSize: 12, color: C.textSec, fontWeight: 600 }}>{s.coaches.length}</div>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column' }}>
              {s.coaches.map((c, idx) => {
                const trainer = window.SPORT_DATA.trainers.find(t => t.id === c.trainerId);
                if (!trainer) return null;
                const isLast = idx === s.coaches.length - 1;
                return (
                  <div key={c.trainerId} onClick={() => navigate && navigate('trainers', { trainerId: trainer.id, backTab: 'sections', backSectionId: s.id })} style={{ display: 'flex', gap: 12, alignItems: 'center', cursor: 'pointer', padding: '10px 0', borderBottom: isLast ? 'none' : `1px solid ${C.border}` }}>
                    <div style={{ width: 48, height: 48, borderRadius: 12, overflow: 'hidden', flexShrink: 0, border: `2px solid ${C.border}` }}>
                      <img src={trainer.photo} alt={trainer.name} style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />
                    </div>
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div style={{ fontWeight: 700, fontSize: 14, color: C.text, lineHeight: 1.25 }}>{trainer.name}</div>
                      <div style={{ fontSize: 11, color: C.textSec, marginTop: 2, display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                        {c.role && <span style={{ background: C.primaryLight, color: C.primary, borderRadius: 6, padding: '1px 6px', fontWeight: 700 }}>{c.role}</span>}
                        <span>{trainer.category}</span>
                        <span>·</span>
                        <span>стаж {trainer.experience} р.</span>
                      </div>
                    </div>
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke={C.textSec} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: 0 }}><polyline points="9 18 15 12 9 6"/></svg>
                  </div>
                );
              })}
            </div>
          </Card>
        ) : (
          <Card onClick={() => {
            const trainer = window.SPORT_DATA.trainers.find(t => t.name === s.coach);
            if (trainer && navigate) navigate('trainers', { trainerId: trainer.id, backTab: 'sections', backSectionId: s.id });
          }} style={{ cursor: 'pointer' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
              <div style={{ fontWeight: 700, fontSize: 15, color: C.text }}>Тренер</div>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke={C.primary} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="9,18 15,12 9,6"/></svg>
            </div>
            <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
              <div style={{ width: 44, height: 44, borderRadius: 12, overflow: 'hidden', flexShrink: 0, border: `2px solid ${C.border}` }}>
                  <img src={(() => { const t = window.SPORT_DATA.trainers.find(t => t.name === s.coach); return t ? t.photo : `https://randomuser.me/api/portraits/lego/1.jpg`; })()} alt={s.coach} style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />
                </div>
              <div>
                <div style={{ fontWeight: 600, fontSize: 14, color: C.text }}>{s.coach}</div>
                <div style={{ fontSize: 12, color: C.textSec }}>{s.coachCategory}</div>
              </div>
            </div>
          </Card>
        )}

        {/* About */}
        {s.description && (
          <Card>
            <div style={{ fontWeight: 700, fontSize: 15, color: C.text, marginBottom: 8 }}>Про секцію</div>
            <div style={{ fontSize: 13, color: C.textSec, lineHeight: 1.6 }}>{s.description}</div>
          </Card>
        )}

      </div>
      </div>

      {/* Lightbox */}
      {lightbox !== null && (
        <div style={{ position: 'absolute', inset: 0, background: 'rgba(0,0,0,0.95)', zIndex: 200, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}
          onClick={() => setLightbox(null)}>
          {/* Close button */}
          <button onClick={() => setLightbox(null)} style={{ position: 'absolute', top: 16, right: 16, width: 36, height: 36, borderRadius: '50%', background: 'rgba(255,255,255,0.15)', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 201 }}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2.5" strokeLinecap="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
          </button>
          {/* Counter */}
          <div style={{ position: 'absolute', top: 22, left: 0, right: 0, textAlign: 'center', color: 'rgba(255,255,255,0.6)', fontSize: 13, fontWeight: 500 }}>{lightbox + 1} / {gallery.length}</div>
          {/* Photo */}
          <img src={gallery[lightbox]} alt="" onClick={e => e.stopPropagation()} style={{ maxWidth: '100%', maxHeight: '70%', borderRadius: 12, objectFit: 'contain' }} />
          {/* Prev / Next */}
          <div style={{ display: 'flex', gap: 20, marginTop: 24 }}>
            <button onClick={e => { e.stopPropagation(); setLightbox(prev => Math.max(0, prev - 1)); }} disabled={lightbox === 0}
              style={{ width: 44, height: 44, borderRadius: '50%', background: lightbox === 0 ? 'rgba(255,255,255,0.08)' : 'rgba(255,255,255,0.2)', border: 'none', cursor: lightbox === 0 ? 'default' : 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round"><polyline points="15,18 9,12 15,6"/></svg>
            </button>
            <button onClick={e => { e.stopPropagation(); setLightbox(prev => Math.min(gallery.length - 1, prev + 1)); }} disabled={lightbox === gallery.length - 1}
              style={{ width: 44, height: 44, borderRadius: '50%', background: lightbox === gallery.length - 1 ? 'rgba(255,255,255,0.08)' : 'rgba(255,255,255,0.2)', border: 'none', cursor: lightbox === gallery.length - 1 ? 'default' : 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round"><polyline points="9,18 15,12 9,6"/></svg>
            </button>
          </div>
          {/* Thumbnails */}
          <div style={{ display: 'flex', gap: 8, marginTop: 16, paddingBottom: 4 }}>
            {gallery.map((url, i) => (
              <div key={i} onClick={e => { e.stopPropagation(); setLightbox(i); }} style={{ width: 48, height: 36, borderRadius: 6, overflow: 'hidden', border: `2px solid ${i === lightbox ? '#fff' : 'transparent'}`, cursor: 'pointer', opacity: i === lightbox ? 1 : 0.5, transition: 'all 0.15s' }}>
                <img src={url} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

window.SectionsScreen = window.SectionsScreen;

// ── Section Map Screen ─────────────────────────────────────────────────────────

function SectionMapScreen({ section: s, location, onBack }) {
  const telHref = 'tel:' + (s.contacts || '').replace(/[^+0-9]/g, '');
  // Use specific location override if provided
  const lat = (location && location.lat) || s.lat || 50.4501;
  const lng = (location && location.lng) || s.lng || 30.5234;
  const displayAddress = (location && location.address) || s.address;
  const displayLocLabel = location && location.label;
  // Determine which locationId corresponds to the displayed point (for highlighting in schedule)
  const activeLocId = (() => {
    if (!location || !Array.isArray(s.locations)) return null;
    const m = s.locations.find(l => l.address === location.address);
    return m ? m.id : null;
  })();
  const locById = (id) => (s.locations || []).find(l => l.id === id);
  const DAY_CODES = ['Нд','Пн','Вт','Ср','Чт','Пт','Сб'];
  const today = DAY_CODES[new Date().getDay()];
  const sportPhotos = {
    'Футбол': 'https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=800&h=200&fit=crop',
    'Плавання': 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=800&h=200&fit=crop',
    'Волейбол': 'https://images.unsplash.com/photo-1612872087720-bb876e2e67d1?w=800&h=200&fit=crop',
    'Карате': 'https://images.unsplash.com/photo-1555597673-b21d5c935865?w=800&h=200&fit=crop',
    'Теніс': 'https://images.unsplash.com/photo-1554068865-24cecd4e34b8?w=800&h=200&fit=crop',
    'Легка атлетика': 'https://images.unsplash.com/photo-1552674605-db6ffd4facb5?w=800&h=200&fit=crop',
    'Баскетбол': 'https://images.unsplash.com/photo-1546519638-68e109498ffc?w=800&h=200&fit=crop',
  };
  const photo = sportPhotos[s.sport];
  const M = window.LeafletMap;

  return (
    <div style={{ background: C.bg, height: '100%', display: 'flex', flexDirection: 'column' }}>
      <BackHeader title="Адреса на карті" onBack={onBack} />
      <div style={{ flex: 1, overflowY: 'auto', WebkitOverflowScrolling: 'touch', minHeight: 0 }}>
        <div style={{ position: 'relative' }}>
          {M
            ? <M markers={[{ id: s.id, name: s.name, typeIcon: s.sportIcon, lat, lng }]} onSelect={() => {}} center={[lat, lng]} zoom={15} height={340} focusedId={s.id} />
            : <div style={{ height: 340, background: '#E8EFFE' }} />}
        </div>
        <div style={{ padding: '14px 16px' }}>
          <Card>
            <div style={{ display: 'flex', gap: 12, alignItems: 'center', marginBottom: 12 }}>
              <div style={{ width: 48, height: 48, borderRadius: 12, background: photo ? `url(${photo})` : C.primaryLight, backgroundSize: 'cover', backgroundPosition: 'center', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 22, flexShrink: 0 }}>
                {!photo && s.sportIcon}
              </div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontWeight: 800, fontSize: 16, color: C.text, lineHeight: 1.25, marginBottom: 2 }}>{displayLocLabel || s.name}</div>
                <div style={{ fontSize: 12, color: C.textSec }}>{displayLocLabel ? `${s.name} · ${s.sport}` : `${s.sport} · ${s.district} р-н`}</div>
              </div>
              <span style={{ background: s.enrollOpen ? C.successLight : '#FEE2E2', color: s.enrollOpen ? '#166534' : '#991B1B', borderRadius: 8, padding: '3px 8px', fontSize: 10, fontWeight: 700, whiteSpace: 'nowrap' }}>
                {s.enrollOpen ? 'Набір відкрито' : 'Набір закрито'}
              </span>
            </div>
            <div style={{ paddingTop: 12, borderTop: `1px solid ${C.border}`, display: 'flex', flexDirection: 'column', gap: 14 }}>
              <div style={{ display: 'flex', gap: 10, alignItems: 'flex-start' }}>
                <span style={{ fontSize: 18 }}>📍</span>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontSize: 11, color: C.textSec, marginBottom: 1 }}>Адреса</div>
                  <div style={{ fontSize: 14, fontWeight: 600, color: C.text }}>{displayAddress}</div>
                </div>
              </div>
              <div style={{ display: 'flex', gap: 10, alignItems: 'flex-start' }}>
                <span style={{ fontSize: 18 }}>🗓</span>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontSize: 11, color: C.textSec, marginBottom: 4 }}>{activeLocId ? 'Розклад у цьому залі' : 'Розклад'}</div>
                  {s.scheduleData && s.scheduleData.length ? (
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 6, marginTop: 2 }}>
                      {s.scheduleData.map(row => {
                        // Filter times by active location if we have one
                        const filteredTimes = activeLocId
                          ? row.times.filter(t => typeof t === 'object' && t.locationId === activeLocId)
                          : row.times;
                        if (activeLocId && filteredTimes.length === 0) return null;
                        const isToday = row.day === today;
                        return (
                          <div key={row.day} style={{ display: 'flex', gap: 8, alignItems: 'flex-start', padding: '2px 0' }}>
                            <div style={{ width: 38, flexShrink: 0, paddingTop: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 2 }}>
                              <span style={isToday
                                ? { background: C.green, color: '#fff', fontWeight: 800, fontSize: 12, borderRadius: 6, padding: '3px 7px', minWidth: 28, textAlign: 'center', boxShadow: '0 1px 2px rgba(14,132,66,0.35)' }
                                : { fontWeight: 700, fontSize: 12, color: C.primary, paddingTop: 1 }
                              }>{row.day}</span>
                            </div>
                            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 4 }}>
                              {filteredTimes.map((t, i) => {
                                const timeStr = typeof t === 'string' ? t : t.time;
                                const st = typeof t === 'object' ? t.state : null;
                                const isPast = st === 'past';
                                const isCurrent = st === 'current';
                                const pillStyle = isPast
                                  ? { background: 'transparent', color: C.textSec, border: `1px dashed ${C.border}`, textDecoration: 'line-through', opacity: 0.7 }
                                  : isCurrent
                                  ? { background: C.green, color: '#fff', boxShadow: '0 1px 2px rgba(14,132,66,0.35)' }
                                  : { background: C.primaryLight, color: C.primary };
                                return (
                                  <span key={i} style={{ ...pillStyle, borderRadius: 8, padding: '2px 8px', fontSize: 12, fontWeight: 600 }}>{timeStr}</span>
                                );
                              })}
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  ) : (
                    <div style={{ fontSize: 13, fontWeight: 600, color: C.text }}>{s.schedule}</div>
                  )}
                </div>
              </div>
              <div style={{ display: 'flex', gap: 10, alignItems: 'flex-start' }}>
                <span style={{ fontSize: 18 }}>👥</span>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontSize: 11, color: C.textSec, marginBottom: 1 }}>Вік</div>
                  <div style={{ fontSize: 14, fontWeight: 600, color: C.text }}>{s.ageFrom}–{s.ageTo} років</div>
                </div>
              </div>
              <div style={{ display: 'flex', gap: 10, alignItems: 'flex-start' }}>
                <span style={{ fontSize: 18 }}>💳</span>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontSize: 11, color: C.textSec, marginBottom: 1 }}>Вартість</div>
                  <div style={{ fontSize: 14, fontWeight: 600, color: C.text }}>{s.price} грн / міс</div>
                </div>
              </div>
              <div style={{ display: 'flex', gap: 10, alignItems: 'flex-start' }}>
                <span style={{ fontSize: 18 }}>🎟</span>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontSize: 11, color: C.textSec, marginBottom: 1 }}>Місць</div>
                  <div style={{ fontSize: 14, fontWeight: 600, color: (s.maxParticipants - s.current) === 0 ? C.danger : C.text }}>
                    {s.maxParticipants - s.current === 0 ? 'Місць немає' : `${s.maxParticipants - s.current} вільних з ${s.maxParticipants}`}
                  </div>
                </div>
              </div>
            </div>
          </Card>
          <a href={`https://www.google.com/maps/dir/?api=1&destination=${lat},${lng}`} target="_blank" rel="noreferrer" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8, background: C.primary, color: '#fff', borderRadius: 14, padding: '14px', fontWeight: 700, fontSize: 15, textDecoration: 'none', marginBottom: 10 }}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="3 11 22 2 13 21 11 13 3 11"/></svg>
            Прокласти маршрут
          </a>
          <a href={telHref} style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8, background: C.card, color: C.text, border: `1.5px solid ${C.border}`, borderRadius: 14, padding: '13px', fontWeight: 700, fontSize: 15, textDecoration: 'none' }}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke={C.text} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
            Телефон · {s.contacts}
          </a>
        </div>
      </div>
    </div>
  );
}
