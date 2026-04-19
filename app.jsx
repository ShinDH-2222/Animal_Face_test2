// Animal Face Test — main app components
// Mobile-first web, shown inside iOS frame.
// Warm interior palette: cream, terracotta, sage, walnut ink.

const ACCENT = '#C97B5F';                      // terracotta
const ACCENT_SOFT = 'rgba(201,123,95,0.14)';
const ACCENT_DEEP = '#A35A45';
const SAGE = '#A8B89A';                        // secondary — sage green
const SAGE_SOFT = 'rgba(168,184,154,0.22)';
const BLUSH = '#E8C9BD';                       // tertiary highlight
const INK = '#3E2D23';                         // warm walnut (not pure black)
const INK_SOFT = '#5B4A3E';
const PAPER = '#F6EFE3';                       // warm cream background
const PAPER2 = '#EADFCC';                      // deeper cream
const CARD = '#FBF6EC';                        // slightly lighter than paper
const MUTED = '#8A7A6B';
const LINE = 'rgba(62,45,35,0.10)';
const LINE_STRONG = 'rgba(62,45,35,0.22)';

// Type families
const SERIF = '"Cormorant Garamond", "Playfair Display", "Noto Serif KR", serif';
const DISPLAY = '"Noto Serif KR", "Cormorant Garamond", serif';
const SANS = 'Pretendard, -apple-system, system-ui, sans-serif';
const MONO = '"JetBrains Mono", ui-monospace, monospace';

const ANIMALS = [
  { id: 'dog',     emoji: '🐶', ko: '강아지상', tag: '친근·해맑음',   traits: ['둥근 눈', '부드러운 인상', '웃는 입꼬리'] },
  { id: 'cat',     emoji: '🐱', ko: '고양이상', tag: '시크·도도',     traits: ['올라간 눈꼬리', '뚜렷한 턱선', '얇은 입술'] },
  { id: 'fox',     emoji: '🦊', ko: '여우상',   tag: '영리·매혹',     traits: ['날렵한 윤곽', '가는 눈매', '또렷한 이목구비'] },
  { id: 'rabbit',  emoji: '🐰', ko: '토끼상',   tag: '귀여움·청순',   traits: ['큰 눈', '작은 인중', '애기 얼굴'] },
  { id: 'bear',    emoji: '🐻', ko: '곰상',     tag: '듬직·포근',     traits: ['넉넉한 볼', '둥근 윤곽', '따뜻한 눈빛'] },
  { id: 'dino',    emoji: '🦖', ko: '공룡상',   tag: '강인·개성',     traits: ['뚜렷한 턱', '짙은 눈썹', '선 굵은 인상'] },
  { id: 'lion',    emoji: '🦁', ko: '사자상',   tag: '카리스마',      traits: ['선 굵은 이목구비', '넓은 이마', '당당한 눈빛'] },
  { id: 'horse',   emoji: '🐴', ko: '말상',     tag: '우아·단정',     traits: ['긴 얼굴형', '시원한 이목구비', '단정한 눈매'] },
  { id: 'wolf',    emoji: '🐺', ko: '늑대상',   tag: '날렵·섹시',     traits: ['날카로운 눈매', '또렷한 턱', '차가운 인상'] },
  { id: 'hamster', emoji: '🐹', ko: '햄스터상', tag: '깜찍·상큼',     traits: ['통통한 볼살', '동그란 눈', '작은 입'] },
];

const COMPAT = {
  dog:     { best: 'cat',     worst: 'wolf' },
  cat:     { best: 'dog',     worst: 'bear' },
  fox:     { best: 'wolf',    worst: 'rabbit' },
  rabbit:  { best: 'bear',    worst: 'fox' },
  bear:    { best: 'rabbit',  worst: 'cat' },
  dino:    { best: 'hamster', worst: 'horse' },
  lion:    { best: 'horse',   worst: 'hamster' },
  horse:   { best: 'lion',    worst: 'dino' },
  wolf:    { best: 'fox',     worst: 'dog' },
  hamster: { best: 'dino',    worst: 'lion' },
};

const byId = (id) => ANIMALS.find(a => a.id === id);

// ──────────────── shared bits ────────────────

function Chip({ children, filled, tone = 'ink', style }) {
  const bg = tone === 'sage' ? SAGE_SOFT : tone === 'accent' ? ACCENT_SOFT : 'transparent';
  const fg = tone === 'sage' ? '#5A6B4E' : tone === 'accent' ? ACCENT_DEEP : INK;
  return (
    <span style={{
      display: 'inline-flex', alignItems: 'center',
      padding: '5px 12px',
      fontSize: 11, letterSpacing: 0.2,
      fontFamily: SANS, fontWeight: 500,
      borderRadius: 999,
      background: filled ? ACCENT : bg,
      color: filled ? '#FFF8EE' : fg,
      border: filled ? 'none' : `1px solid ${LINE_STRONG}`,
      ...style,
    }}>{children}</span>
  );
}

function MonoLabel({ children, style }) {
  return (
    <div style={{
      fontFamily: MONO,
      fontSize: 10, letterSpacing: 1.6, textTransform: 'uppercase',
      color: MUTED, ...style,
    }}>{children}</div>
  );
}

// small decorative serif word — used for section ornaments
function SerifWord({ children, style }) {
  return (
    <span style={{
      fontFamily: SERIF, fontStyle: 'italic', fontWeight: 500,
      color: ACCENT, letterSpacing: 0.2,
      ...style,
    }}>{children}</span>
  );
}

function BigBtn({ children, onClick, primary = true, style }) {
  return (
    <button onClick={onClick} style={{
      height: 58, borderRadius: 999, cursor: 'pointer',
      padding: '0 30px', fontSize: 16, fontWeight: 600,
      fontFamily: SANS,
      letterSpacing: -0.2,
      background: primary ? ACCENT : 'transparent',
      color: primary ? '#FFF8EE' : INK,
      boxShadow: primary ? '0 10px 24px rgba(201,123,95,0.28), inset 0 1px 0 rgba(255,255,255,0.25)' : 'none',
      border: primary ? 'none' : `1.3px solid ${LINE_STRONG}`,
      display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: 8,
      transition: 'transform 0.15s',
      ...style,
    }}>{children}</button>
  );
}

// Onboarding ────────────────
function Onboarding({ onStart }) {
  return (
    <div style={{
      height: '100%', background: PAPER, color: INK,
      display: 'flex', flexDirection: 'column',
      padding: '60px 26px 36px', position: 'relative', overflow: 'hidden',
    }}>
      {/* soft decorative arches (interior vibe) */}
      <svg viewBox="0 0 390 844" preserveAspectRatio="none" style={{
        position: 'absolute', inset: 0, width: '100%', height: '100%',
        pointerEvents: 'none',
      }}>
        <defs>
          <radialGradient id="warmGlow" cx="30%" cy="22%" r="55%">
            <stop offset="0%" stopColor={BLUSH} stopOpacity="0.55"/>
            <stop offset="100%" stopColor={BLUSH} stopOpacity="0"/>
          </radialGradient>
          <radialGradient id="sageGlow" cx="80%" cy="72%" r="45%">
            <stop offset="0%" stopColor={SAGE} stopOpacity="0.38"/>
            <stop offset="100%" stopColor={SAGE} stopOpacity="0"/>
          </radialGradient>
        </defs>
        <rect width="390" height="844" fill="url(#warmGlow)"/>
        <rect width="390" height="844" fill="url(#sageGlow)"/>
        {/* arch window */}
        <path d="M 60 240 Q 60 150 195 150 Q 330 150 330 240 L 330 360 L 60 360 Z"
              fill="none" stroke={LINE_STRONG} strokeWidth="1"/>
        <path d="M 195 150 L 195 360 M 60 255 L 330 255" stroke={LINE_STRONG} strokeWidth="0.6"/>
      </svg>

      {/* floating animal emojis — softer */}
      <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}>
        {[
          { e: '🐰', x: '12%', y: '14%', r: -6,  s: 34 },
          { e: '🌿', x: '78%', y: '10%', r: 10,  s: 30 },
          { e: '🐱', x: '80%', y: '32%', r: -8,  s: 38 },
          { e: '🕊️', x: '8%',  y: '40%', r: 4,  s: 26 },
          { e: '🐻', x: '82%', y: '62%', r: -4, s: 36 },
          { e: '🌸', x: '10%', y: '66%', r: 12, s: 28 },
        ].map((it, i) => (
          <div key={i} style={{
            position: 'absolute', left: it.x, top: it.y,
            fontSize: it.s, transform: `rotate(${it.r}deg)`,
            opacity: 0.55,
          }}>{it.e}</div>
        ))}
      </div>

      <div style={{ position: 'relative', zIndex: 2 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <div style={{ width: 26, height: 1, background: ACCENT }}/>
          <MonoLabel style={{ color: ACCENT, letterSpacing: 2 }}>animal · face · study</MonoLabel>
        </div>
      </div>

      <div style={{
        flex: 1, display: 'flex', flexDirection: 'column',
        justifyContent: 'center', position: 'relative', zIndex: 2,
      }}>
        <div style={{
          fontFamily: DISPLAY,
          fontSize: 54, fontWeight: 500, lineHeight: 1.1, letterSpacing: -1,
          color: INK,
        }}>
          당신을 닮은<br/>
          <SerifWord style={{ fontSize: 58, fontWeight: 600 }}>나의</SerifWord>{' '}
          <span style={{
            borderBottom: `3px solid ${ACCENT}`, paddingBottom: 2,
          }}>동물</span>
        </div>
        <p style={{
          marginTop: 22, fontSize: 15.5, lineHeight: 1.7, color: INK_SOFT,
          maxWidth: 290, letterSpacing: -0.2,
          fontFamily: SANS, fontWeight: 400,
        }}>
          사진 한 장으로 만나는 10가지 얼굴.<br/>
          오늘의 나와 가장 닮은 동물을<br/>
          부드럽게 찾아 드릴게요.
        </p>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 12, position: 'relative', zIndex: 2 }}>
        <BigBtn onClick={onStart}>
          시작하기
          <span style={{ fontSize: 18 }}>✦</span>
        </BigBtn>
        <div style={{
          textAlign: 'center', fontSize: 11.5, color: MUTED,
          fontFamily: SANS, letterSpacing: 0,
        }}>
          사진은 브라우저에서만 분석되며 저장되지 않아요
        </div>
      </div>
    </div>
  );
}

// Upload ────────────────
function Upload({ onUpload, onBack }) {
  const fileRef = React.useRef(null);
  const [drag, setDrag] = React.useState(false);

  const handleFile = (f) => {
    if (!f) return;
    const reader = new FileReader();
    reader.onload = () => onUpload(reader.result);
    reader.readAsDataURL(f);
  };

  return (
    <div style={{
      height: '100%', background: PAPER, color: INK,
      display: 'flex', flexDirection: 'column',
      padding: '56px 24px 32px',
    }}>
      <button onClick={onBack} style={{
        background: CARD, border: `1px solid ${LINE}`,
        width: 38, height: 38, borderRadius: 999,
        cursor: 'pointer', padding: 0,
        fontSize: 16, alignSelf: 'flex-start', color: INK,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
      }}>←</button>

      <div style={{ marginTop: 28 }}>
        <MonoLabel style={{ color: ACCENT }}>step 01 / 02 · 사진 올리기</MonoLabel>
        <div style={{
          marginTop: 10,
          fontFamily: DISPLAY, fontWeight: 500,
          fontSize: 32, letterSpacing: -0.8,
          lineHeight: 1.25,
        }}>
          얼굴이 잘 보이는<br/>
          <SerifWord>사진 한 장</SerifWord>을 올려주세요
        </div>
      </div>

      <div
        onClick={() => fileRef.current?.click()}
        onDragOver={(e) => { e.preventDefault(); setDrag(true); }}
        onDragLeave={() => setDrag(false)}
        onDrop={(e) => {
          e.preventDefault(); setDrag(false);
          handleFile(e.dataTransfer.files?.[0]);
        }}
        style={{
          marginTop: 26, flex: 1, borderRadius: 28, cursor: 'pointer',
          border: `1.5px dashed ${drag ? ACCENT : LINE_STRONG}`,
          background: drag ? ACCENT_SOFT : CARD,
          display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
          gap: 18, textAlign: 'center', padding: 28,
          transition: 'all 0.2s',
          boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.6)',
        }}>
        {/* soft circular photo slot */}
        <div style={{
          width: 108, height: 108, borderRadius: '50%',
          background: `radial-gradient(circle at 30% 25%, ${BLUSH}, ${PAPER2})`,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontSize: 44,
          boxShadow: `inset 0 0 0 1px ${LINE_STRONG}`,
        }}>🌷</div>
        <div>
          <div style={{
            fontSize: 17, fontWeight: 600, letterSpacing: -0.3,
            fontFamily: SANS,
          }}>
            탭하여 사진 선택
          </div>
          <div style={{ fontSize: 13, color: MUTED, marginTop: 4 }}>
            또는 이곳에 드래그 앤 드롭
          </div>
        </div>
        <div style={{
          display: 'flex', gap: 6, flexWrap: 'wrap', justifyContent: 'center',
          maxWidth: 260, marginTop: 2,
        }}>
          <Chip tone="accent">정면</Chip>
          <Chip tone="sage">밝은 조명</Chip>
          <Chip tone="accent">민낯 권장</Chip>
        </div>
      </div>

      <input
        ref={fileRef}
        type="file"
        accept="image/*"
        style={{ display: 'none' }}
        onChange={(e) => handleFile(e.target.files?.[0])}
      />

      <div style={{
        marginTop: 16,
        padding: '14px 18px',
        background: SAGE_SOFT,
        borderRadius: 18,
        fontSize: 12.5, lineHeight: 1.55, color: INK_SOFT,
        border: `1px solid rgba(168,184,154,0.35)`,
      }}>
        <span style={{ color: INK, fontWeight: 600 }}>🌿 안내</span> — 사진은
        브라우저에서만 분석되며 어디에도 저장되지 않아요. 편안하게 올려주세요.
      </div>
    </div>
  );
}

Object.assign(window, {
  ACCENT, ACCENT_SOFT, ACCENT_DEEP, SAGE, SAGE_SOFT, BLUSH,
  INK, INK_SOFT, PAPER, PAPER2, CARD, MUTED, LINE, LINE_STRONG,
  SERIF, DISPLAY, SANS, MONO,
  ANIMALS, COMPAT, byId,
  Chip, MonoLabel, SerifWord, BigBtn,
  Onboarding, Upload,
});
