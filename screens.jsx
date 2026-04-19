// Loading, Result (3 variants), Detail, Compatibility, Share screens
// Warm interior palette — cream, terracotta, sage, walnut ink.

// ──────────────── LOADING (soft reveal) ────────────────
function Loading({ photo, status }) {
  const [phase, setPhase] = React.useState(0);
  const steps = [
    '얼굴 윤곽을 살피는 중…',
    '눈·코·입의 결을 따라가며…',
    '10가지 동물과 나란히 두고…',
    '가장 가까운 얼굴을 찾는 중…',
  ];
  React.useEffect(() => {
    const t = setInterval(() => setPhase(p => (p + 1) % steps.length), 1100);
    return () => clearInterval(t);
  }, []);

  return (
    <div style={{
      height: '100%', background: PAPER, color: INK,
      display: 'flex', flexDirection: 'column',
      padding: '64px 26px 40px', position: 'relative', overflow: 'hidden',
    }}>
      {/* warm ambient glow */}
      <svg viewBox="0 0 390 844" preserveAspectRatio="none" style={{
        position: 'absolute', inset: 0, width: '100%', height: '100%', pointerEvents: 'none',
      }}>
        <defs>
          <radialGradient id="lglow" cx="50%" cy="40%" r="60%">
            <stop offset="0%" stopColor={BLUSH} stopOpacity="0.7"/>
            <stop offset="100%" stopColor={BLUSH} stopOpacity="0"/>
          </radialGradient>
        </defs>
        <rect width="390" height="844" fill="url(#lglow)"/>
      </svg>

      <div style={{ display: 'flex', alignItems: 'center', gap: 8, position: 'relative', zIndex: 2 }}>
        <div style={{ width: 20, height: 1, background: ACCENT }}/>
        <MonoLabel style={{ color: ACCENT }}>step 02 · 분석 중 · 0{phase + 1}</MonoLabel>
      </div>

      <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative', zIndex: 2 }}>
        <div style={{
          width: 260, height: 320,
          borderRadius: 150,
          position: 'relative', overflow: 'hidden',
          boxShadow: `0 30px 60px rgba(62,45,35,0.18), inset 0 0 0 6px ${CARD}, inset 0 0 0 7px ${LINE_STRONG}`,
        }}>
          <img src={photo} alt="" style={{
            width: '100%', height: '100%', objectFit: 'cover',
          }}/>

          {/* warm sweeping wash */}
          <div style={{
            position: 'absolute', inset: 0,
            background: `linear-gradient(180deg, transparent 0%, ${ACCENT_SOFT} 50%, transparent 100%)`,
            animation: 'warmScan 2.4s ease-in-out infinite',
          }}/>

          {/* gentle landmark dots */}
          <svg viewBox="0 0 260 320" style={{
            position: 'absolute', inset: 0, width: '100%', height: '100%', pointerEvents: 'none',
          }}>
            {[[100,125],[160,125],[130,170],[108,215],[152,215],[130,205]].map(([x,y], i) => (
              <g key={i}>
                <circle cx={x} cy={y} r="8" fill="none" stroke="#FFF8EE" strokeWidth="1" opacity="0.4">
                  <animate attributeName="r" values="4;10;4" dur="2s" begin={`${i*0.2}s`} repeatCount="indefinite"/>
                  <animate attributeName="opacity" values="0.1;0.5;0.1" dur="2s" begin={`${i*0.2}s`} repeatCount="indefinite"/>
                </circle>
                <circle cx={x} cy={y} r="2.5" fill="#FFF8EE"/>
              </g>
            ))}
          </svg>
        </div>

        {/* floating sparkles around */}
        {['✦','✿','✦','❀'].map((s, i) => {
          const pos = [
            { top: '8%',  left: '14%' },
            { top: '18%', right: '10%' },
            { bottom: '18%', left: '8%' },
            { bottom: '10%', right: '14%' },
          ][i];
          return (
            <div key={i} style={{
              position: 'absolute', ...pos,
              fontSize: i % 2 ? 14 : 18, color: ACCENT,
              animation: `sparkle 2.${i+1}s ease-in-out infinite`,
            }}>{s}</div>
          );
        })}
      </div>

      <div style={{ paddingTop: 12, position: 'relative', zIndex: 2 }}>
        <div style={{
          fontFamily: DISPLAY, fontSize: 22, fontWeight: 500,
          letterSpacing: -0.4, lineHeight: 1.4, minHeight: 30,
          color: INK,
        }}>{status || steps[phase]}</div>

        {/* progress */}
        <div style={{
          marginTop: 18, height: 4, background: PAPER2, borderRadius: 10, overflow: 'hidden',
        }}>
          <div style={{
            height: '100%', background: `linear-gradient(90deg, ${ACCENT}, ${BLUSH})`,
            borderRadius: 10,
            animation: 'progressWarm 6s ease-in-out infinite',
          }}/>
        </div>

        <div style={{
          marginTop: 12,
          fontFamily: SANS, fontSize: 12, color: MUTED,
          textAlign: 'center', letterSpacing: -0.2,
        }}>잠시만 기다려 주세요 · 약 5초</div>
      </div>

      <style>{`
        @keyframes warmScan {
          0%   { transform: translateY(-100%); }
          100% { transform: translateY(100%); }
        }
        @keyframes progressWarm {
          0%   { width: 4%; }
          80%  { width: 92%; }
          100% { width: 98%; }
        }
        @keyframes sparkle {
          0%, 100% { opacity: 0.25; transform: scale(0.8) rotate(0deg); }
          50%      { opacity: 1;    transform: scale(1.15) rotate(20deg); }
        }
      `}</style>
    </div>
  );
}

// ──────────────── shared styles ────────────────
const actionBtn = (primary) => ({
  flex: 1, height: 52, borderRadius: 999,
  border: primary ? 'none' : `1.3px solid ${LINE_STRONG}`,
  background: primary ? ACCENT : CARD,
  color: primary ? '#FFF8EE' : INK,
  fontSize: 14.5, fontWeight: 600, cursor: 'pointer',
  letterSpacing: -0.2,
  fontFamily: SANS,
  boxShadow: primary ? '0 8px 20px rgba(201,123,95,0.25)' : 'none',
});

const screenShell = {
  height: '100%', background: PAPER, color: INK,
  display: 'flex', flexDirection: 'column',
  padding: '56px 22px 24px', overflow: 'auto',
};

// ──────────────── RESULT — VARIANT A (WARM POSTER) ────────────────
function ResultPoster({ result, photo, onDetail, onCompat, onShare, onRetake }) {
  const a = byId(result.id);
  return (
    <div style={screenShell}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <button onClick={onRetake} style={topBtn}>← 다시</button>
        <MonoLabel style={{ color: ACCENT }}>match · {Math.round(result.score)}%</MonoLabel>
      </div>

      {/* HERO CARD */}
      <div style={{
        marginTop: 20, padding: '28px 26px 26px', borderRadius: 32,
        background: `linear-gradient(160deg, ${BLUSH} 0%, ${PAPER2} 100%)`,
        position: 'relative', overflow: 'hidden',
      }}>
        {/* decorative ornament */}
        <svg width="70" height="70" viewBox="0 0 70 70" style={{
          position: 'absolute', top: 14, right: 14, opacity: 0.5,
        }}>
          <circle cx="35" cy="35" r="28" fill="none" stroke={ACCENT} strokeWidth="0.8"/>
          <circle cx="35" cy="35" r="20" fill="none" stroke={ACCENT} strokeWidth="0.6" strokeDasharray="2 3"/>
          <text x="35" y="39" textAnchor="middle" fontSize="14" fill={ACCENT} fontFamily={SERIF} fontStyle="italic">you</text>
        </svg>

        <MonoLabel style={{ color: ACCENT_DEEP }}>today's you are</MonoLabel>
        <div style={{
          marginTop: 10,
          fontFamily: DISPLAY, fontWeight: 500,
          fontSize: 56, letterSpacing: -1.5, lineHeight: 0.98, color: INK,
        }}>
          <SerifWord style={{ fontSize: 44, color: ACCENT_DEEP }}>the</SerifWord><br/>
          {a.ko.replace('상','')}<span style={{ color: ACCENT }}>상</span>
        </div>
        <div style={{
          marginTop: 10, fontSize: 14, color: INK_SOFT,
          letterSpacing: -0.2, fontFamily: SANS,
        }}>{a.tag}</div>

        {/* soft photo + emoji pair */}
        <div style={{
          marginTop: 22, display: 'grid',
          gridTemplateColumns: '1fr 1fr', gap: 10,
        }}>
          <div style={{
            aspectRatio: '3/4', borderRadius: 22, overflow: 'hidden',
            background: CARD, boxShadow: '0 8px 22px rgba(62,45,35,0.12)',
          }}>
            <img src={photo} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }}/>
          </div>
          <div style={{
            aspectRatio: '3/4', borderRadius: 22, background: CARD,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: 110, position: 'relative',
            boxShadow: '0 8px 22px rgba(62,45,35,0.12)',
          }}>
            {a.emoji}
          </div>
        </div>
      </div>

      {/* traits */}
      <div style={{ marginTop: 20 }}>
        <MonoLabel style={{ color: ACCENT }}>key · traits</MonoLabel>
        <div style={{ marginTop: 10, display: 'flex', flexWrap: 'wrap', gap: 6 }}>
          {a.traits.map((t, i) => <Chip key={i} tone={i % 2 ? 'sage' : 'accent'}>{t}</Chip>)}
        </div>
      </div>

      {/* top 3 */}
      <div style={{ marginTop: 22 }}>
        <MonoLabel style={{ color: ACCENT }}>top · 3 · matches</MonoLabel>
        <div style={{ marginTop: 12, display: 'flex', flexDirection: 'column', gap: 10 }}>
          {result.top.slice(0, 3).map((r, i) => {
            const animal = byId(r.id);
            return (
              <div key={r.id} style={{
                display: 'flex', alignItems: 'center', gap: 12,
                padding: '10px 14px', borderRadius: 16,
                background: i === 0 ? ACCENT_SOFT : CARD,
                border: `1px solid ${i === 0 ? 'rgba(201,123,95,0.3)' : LINE}`,
              }}>
                <div style={{
                  fontFamily: SERIF, fontStyle: 'italic', fontSize: 14,
                  color: ACCENT_DEEP, width: 22,
                }}>0{i+1}</div>
                <div style={{ fontSize: 24 }}>{animal.emoji}</div>
                <div style={{ flex: 1, fontSize: 14, fontWeight: 600, fontFamily: SANS }}>{animal.ko}</div>
                <div style={{
                  flex: 1, height: 6, background: PAPER2, borderRadius: 6, overflow: 'hidden',
                }}>
                  <div style={{
                    height: '100%', width: `${r.score}%`, borderRadius: 6,
                    background: i === 0 ? ACCENT : SAGE,
                  }}/>
                </div>
                <div style={{
                  fontFamily: SERIF, fontSize: 16, fontWeight: 600,
                  width: 40, textAlign: 'right', color: INK,
                }}>{Math.round(r.score)}</div>
              </div>
            );
          })}
        </div>
      </div>

      <div style={{ marginTop: 22, display: 'flex', flexDirection: 'column', gap: 8 }}>
        <div style={{ display: 'flex', gap: 8 }}>
          <button onClick={onDetail} style={actionBtn(false)}>세부 특징</button>
          <button onClick={onCompat} style={actionBtn(false)}>상성 보기</button>
        </div>
        <button onClick={onShare} style={actionBtn(true)}>결과 공유하기 ✦</button>
      </div>
    </div>
  );
}

const topBtn = {
  background: CARD, border: `1px solid ${LINE}`,
  padding: '8px 14px', borderRadius: 999,
  fontFamily: SANS, fontSize: 12.5, color: INK,
  cursor: 'pointer', letterSpacing: -0.2,
};

// ──────────────── RESULT — VARIANT B (EDITORIAL / ATELIER) ────────────────
function ResultEditorial({ result, photo, onDetail, onCompat, onShare, onRetake }) {
  const a = byId(result.id);
  return (
    <div style={screenShell}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <button onClick={onRetake} style={topBtn}>← 다시</button>
        <MonoLabel style={{ color: ACCENT }}>vol. 042 · spring</MonoLabel>
      </div>

      {/* masthead */}
      <div style={{
        marginTop: 22, paddingBottom: 14,
        borderBottom: `1px solid ${LINE_STRONG}`,
        position: 'relative',
      }}>
        <div style={{
          fontFamily: SERIF, fontStyle: 'italic', fontWeight: 400,
          fontSize: 14, color: ACCENT, letterSpacing: 0.5,
        }}>the face atelier</div>
        <div style={{
          fontFamily: DISPLAY, fontWeight: 500,
          fontSize: 40, letterSpacing: -0.8, lineHeight: 1,
          marginTop: 4, color: INK,
        }}>얼굴 · 연구소</div>
        <div style={{
          position: 'absolute', right: 0, bottom: 14,
          fontFamily: SERIF, fontStyle: 'italic',
          fontSize: 12, color: MUTED,
        }}>N° {Math.round(result.score)}</div>
      </div>

      {/* headline */}
      <div style={{ marginTop: 22 }}>
        <MonoLabel style={{ color: ACCENT }}>오늘의 얼굴</MonoLabel>
        <div style={{
          marginTop: 12,
          fontFamily: DISPLAY, fontWeight: 500,
          fontSize: 38, lineHeight: 1.15, letterSpacing: -1, color: INK,
        }}>
          당신은 <SerifWord style={{ fontWeight: 600, fontSize: 40, color: INK }}>{a.ko}</SerifWord>
          <br/>입니다.
        </div>
      </div>

      {/* soft photo frame */}
      <div style={{
        marginTop: 20, position: 'relative',
        borderRadius: 20, overflow: 'hidden',
        aspectRatio: '4/5',
        background: CARD,
        boxShadow: '0 20px 40px rgba(62,45,35,0.14)',
      }}>
        <img src={photo} alt="" style={{
          width: '100%', height: '100%', objectFit: 'cover',
        }}/>
        <div style={{
          position: 'absolute', bottom: 14, right: 14,
          width: 76, height: 76, borderRadius: '50%',
          background: CARD, display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontSize: 42,
          boxShadow: '0 6px 18px rgba(62,45,35,0.22)',
        }}>{a.emoji}</div>
        <div style={{
          position: 'absolute', top: 14, left: 14,
          fontFamily: SERIF, fontStyle: 'italic', fontSize: 13,
          color: '#FFF8EE', letterSpacing: 0.4,
          textShadow: '0 1px 8px rgba(0,0,0,0.4)',
        }}>— plate no. 01</div>
      </div>

      {/* lede with drop cap */}
      <div style={{ marginTop: 22, columnCount: 2, columnGap: 16 }}>
        <p style={{
          fontFamily: SERIF, fontSize: 15, lineHeight: 1.65,
          margin: 0, color: INK_SOFT, breakInside: 'avoid',
        }}>
          <span style={{
            fontFamily: DISPLAY, fontWeight: 500,
            fontSize: 48, float: 'left', lineHeight: 0.85,
            paddingRight: 6, paddingTop: 4, color: ACCENT,
          }}>{a.ko[0]}</span>
          한 인상을 주는 얼굴입니다. {a.traits.join(', ')}이 어우러져,
          전체적으로 <span style={{ background: ACCENT_SOFT, color: ACCENT_DEEP, padding: '0 4px', borderRadius: 3 }}>{a.tag}</span>한
          분위기를 자아냅니다.
        </p>
      </div>

      {/* stats row */}
      <div style={{
        marginTop: 22, padding: '14px 0',
        borderTop: `1px solid ${LINE_STRONG}`, borderBottom: `1px solid ${LINE_STRONG}`,
        display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 8,
      }}>
        {[
          { k: 'match', v: `${Math.round(result.score)}%` },
          { k: '2nd', v: byId(result.top[1].id).ko.replace('상','') },
          { k: 'mood', v: a.tag.split('·')[0] },
        ].map((s, i) => (
          <div key={i} style={{
            borderRight: i < 2 ? `1px solid ${LINE}` : 'none',
          }}>
            <MonoLabel style={{ color: ACCENT }}>{s.k}</MonoLabel>
            <div style={{
              fontFamily: DISPLAY, fontSize: 20, fontWeight: 500,
              marginTop: 4, color: INK, letterSpacing: -0.3,
            }}>{s.v}</div>
          </div>
        ))}
      </div>

      <div style={{ marginTop: 22, display: 'flex', flexDirection: 'column', gap: 8 }}>
        <div style={{ display: 'flex', gap: 8 }}>
          <button onClick={onDetail} style={actionBtn(false)}>세부 리포트</button>
          <button onClick={onCompat} style={actionBtn(false)}>궁합</button>
        </div>
        <button onClick={onShare} style={actionBtn(true)}>공유하기 ✦</button>
      </div>
    </div>
  );
}

// ──────────────── RESULT — VARIANT C (CERTIFICATE CARD) ────────────────
function ResultTicket({ result, photo, onDetail, onCompat, onShare, onRetake }) {
  const a = byId(result.id);
  const code = a.id.toUpperCase() + '·' + String(Math.round(result.score * 7)).padStart(4, '0');
  return (
    <div style={screenShell}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <button onClick={onRetake} style={topBtn}>← 다시</button>
        <MonoLabel style={{ color: ACCENT }}>certificate · {code}</MonoLabel>
      </div>

      {/* CERTIFICATE */}
      <div style={{
        marginTop: 22, position: 'relative',
        background: CARD,
        borderRadius: 24,
        padding: '26px 24px',
        boxShadow: `0 0 0 1px ${LINE_STRONG}, 0 20px 50px rgba(62,45,35,0.14)`,
        overflow: 'hidden',
      }}>
        {/* ornamental frame */}
        <div style={{
          position: 'absolute', inset: 10, border: `1px solid ${ACCENT}55`,
          borderRadius: 18, pointerEvents: 'none',
        }}/>

        <div style={{ position: 'relative' }}>
          <div style={{ textAlign: 'center' }}>
            <div style={{ fontSize: 20, color: ACCENT }}>❀ ❀ ❀</div>
            <div style={{
              marginTop: 8, fontFamily: SERIF, fontStyle: 'italic',
              fontSize: 14, color: MUTED, letterSpacing: 1,
            }}>— certificate of —</div>
            <div style={{
              marginTop: 4,
              fontFamily: DISPLAY, fontWeight: 500,
              fontSize: 26, letterSpacing: -0.3, color: INK,
            }}>나의 동물상</div>
          </div>

          {/* circular photo with emoji pendant */}
          <div style={{
            marginTop: 22, display: 'flex', justifyContent: 'center', position: 'relative',
          }}>
            <div style={{
              width: 150, height: 150, borderRadius: '50%', overflow: 'hidden',
              boxShadow: `0 0 0 4px ${PAPER}, 0 0 0 5px ${ACCENT}, 0 10px 28px rgba(62,45,35,0.18)`,
            }}>
              <img src={photo} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }}/>
            </div>
            <div style={{
              position: 'absolute', bottom: -6, right: 'calc(50% - 86px)',
              width: 54, height: 54, borderRadius: '50%',
              background: PAPER, display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: 30, boxShadow: '0 6px 16px rgba(62,45,35,0.18)',
            }}>{a.emoji}</div>
          </div>

          <div style={{ textAlign: 'center', marginTop: 22 }}>
            <div style={{
              fontFamily: SERIF, fontStyle: 'italic', fontSize: 13,
              color: ACCENT_DEEP, letterSpacing: 0.6,
            }}>this lovely face is</div>
            <div style={{
              marginTop: 4,
              fontFamily: DISPLAY, fontSize: 38, fontWeight: 500,
              letterSpacing: -1, lineHeight: 1, color: INK,
            }}>{a.ko}</div>
            <div style={{ marginTop: 8, fontSize: 13, color: INK_SOFT, fontFamily: SANS }}>{a.tag}</div>
          </div>

          {/* match score bar */}
          <div style={{
            marginTop: 22, padding: '14px 16px',
            background: PAPER, borderRadius: 14,
            display: 'flex', alignItems: 'center', gap: 14,
          }}>
            <MonoLabel style={{ color: ACCENT }}>match</MonoLabel>
            <div style={{ flex: 1, height: 6, background: PAPER2, borderRadius: 6 }}>
              <div style={{ width: `${Math.round(result.score)}%`, height: '100%', background: `linear-gradient(90deg, ${ACCENT}, ${BLUSH})`, borderRadius: 6 }}/>
            </div>
            <div style={{ fontFamily: DISPLAY, fontSize: 20, fontWeight: 600, color: ACCENT_DEEP }}>
              {Math.round(result.score)}%
            </div>
          </div>

          {/* details grid */}
          <div style={{
            marginTop: 14, display: 'grid',
            gridTemplateColumns: '1fr 1fr', gap: '10px 14px',
            padding: '12px 4px 0',
            borderTop: `1px dashed ${LINE_STRONG}`,
          }}>
            {[
              ['code', code],
              ['date', new Date().toISOString().slice(0, 10)],
              ['2nd', byId(result.top[1].id).ko],
              ['3rd', byId(result.top[2].id).ko],
            ].map(([k, v], i) => (
              <div key={i}>
                <MonoLabel style={{ color: ACCENT }}>{k}</MonoLabel>
                <div style={{
                  fontFamily: SERIF, fontSize: 14, fontWeight: 500,
                  marginTop: 2, color: INK,
                }}>{v}</div>
              </div>
            ))}
          </div>

          {/* signature */}
          <div style={{
            marginTop: 18, paddingTop: 14,
            borderTop: `1px solid ${LINE}`,
            display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end',
          }}>
            <div>
              <div style={{
                fontFamily: SERIF, fontStyle: 'italic', fontSize: 20,
                color: ACCENT_DEEP, transform: 'rotate(-4deg)',
                transformOrigin: 'left',
              }}>Atelier</div>
              <MonoLabel style={{ color: MUTED, marginTop: 2 }}>signed</MonoLabel>
            </div>
            <div style={{ fontSize: 22, color: ACCENT }}>✦ ❀ ✦</div>
          </div>
        </div>
      </div>

      <div style={{ marginTop: 22, display: 'flex', flexDirection: 'column', gap: 8 }}>
        <div style={{ display: 'flex', gap: 8 }}>
          <button onClick={onDetail} style={actionBtn(false)}>세부 특징</button>
          <button onClick={onCompat} style={actionBtn(false)}>상성</button>
        </div>
        <button onClick={onShare} style={actionBtn(true)}>공유하기 ✦</button>
      </div>
    </div>
  );
}

// ──────────────── DETAIL ────────────────
function Detail({ result, photo, onBack }) {
  const a = byId(result.id);
  const features = [
    { k: '눈',  label: 'eyes',  desc: result.features?.eyes  || '또렷하고 인상적인 눈매' },
    { k: '코',  label: 'nose',  desc: result.features?.nose  || '균형 잡힌 콧대' },
    { k: '입',  label: 'mouth', desc: result.features?.mouth || '부드러운 입꼬리' },
    { k: '턱',  label: 'jaw',   desc: result.features?.jaw   || '자연스러운 턱선' },
  ];

  return (
    <div style={screenShell}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <button onClick={onBack} style={topBtn}>← 결과</button>
        <MonoLabel style={{ color: ACCENT }}>face · report</MonoLabel>
      </div>

      <div style={{ marginTop: 22 }}>
        <MonoLabel style={{ color: ACCENT }}>세부 특징</MonoLabel>
        <div style={{
          marginTop: 10,
          fontFamily: DISPLAY, fontWeight: 500, fontSize: 34,
          letterSpacing: -1, lineHeight: 1.1, color: INK,
        }}>
          {a.ko.replace('상','')}상의<br/>
          <SerifWord style={{ fontSize: 40 }}>디테일</SerifWord>
        </div>
      </div>

      <div style={{ marginTop: 22, display: 'flex', flexDirection: 'column', gap: 12 }}>
        {features.map((f, i) => (
          <div key={f.k} style={{
            background: CARD, borderRadius: 22, padding: '18px 20px',
            border: `1px solid ${LINE}`,
            boxShadow: '0 4px 14px rgba(62,45,35,0.05)',
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              <div style={{
                width: 42, height: 42, borderRadius: '50%',
                background: i % 2 ? SAGE_SOFT : ACCENT_SOFT,
                color: i % 2 ? '#5A6B4E' : ACCENT_DEEP,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontFamily: DISPLAY, fontWeight: 600, fontSize: 20,
              }}>{f.k}</div>
              <div style={{ flex: 1 }}>
                <MonoLabel style={{ color: ACCENT }}>{f.label}</MonoLabel>
                <div style={{
                  fontFamily: SERIF, fontStyle: 'italic', fontSize: 13,
                  color: MUTED, marginTop: 2,
                }}>detail · 0{i+1} of 04</div>
              </div>
            </div>
            <div style={{
              marginTop: 12, fontSize: 14.5, lineHeight: 1.65,
              letterSpacing: -0.2, color: INK_SOFT, fontFamily: SANS,
            }}>{f.desc}</div>
          </div>
        ))}
      </div>

      <div style={{
        marginTop: 20, padding: '20px',
        borderRadius: 22,
        background: `linear-gradient(140deg, ${BLUSH} 0%, ${PAPER2} 100%)`,
      }}>
        <MonoLabel style={{ color: ACCENT_DEEP }}>summary</MonoLabel>
        <div style={{
          marginTop: 8, fontSize: 15, lineHeight: 1.7,
          letterSpacing: -0.2, color: INK,
          fontFamily: SERIF,
        }}>
          “{result.summary || `전체적으로 ${a.tag}한 인상으로, ${a.traits[0]}과 ${a.traits[1]}이 어우러져 ${a.ko}의 분위기를 완성합니다.`}”
        </div>
      </div>
    </div>
  );
}

// ──────────────── COMPATIBILITY ────────────────
function Compatibility({ result, onBack }) {
  const me = byId(result.id);
  const best = byId(COMPAT[result.id].best);
  const worst = byId(COMPAT[result.id].worst);

  return (
    <div style={screenShell}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <button onClick={onBack} style={topBtn}>← 결과</button>
        <MonoLabel style={{ color: ACCENT }}>compatibility · 궁합</MonoLabel>
      </div>

      <div style={{ marginTop: 22 }}>
        <MonoLabel style={{ color: ACCENT }}>나와 잘 맞는</MonoLabel>
        <div style={{
          marginTop: 10,
          fontFamily: DISPLAY, fontWeight: 500, fontSize: 34,
          letterSpacing: -1, lineHeight: 1.1, color: INK,
        }}>
          오늘의 <SerifWord style={{ fontSize: 38 }}>인연</SerifWord><br/>
          동물상
        </div>
      </div>

      {/* me + best as a pair */}
      <div style={{
        marginTop: 22, padding: '22px 20px',
        borderRadius: 26,
        background: `linear-gradient(140deg, ${BLUSH} 0%, ${SAGE_SOFT} 120%)`,
        position: 'relative',
      }}>
        <div style={{
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        }}>
          <div style={{ textAlign: 'center', flex: 1 }}>
            <div style={{ fontSize: 48 }}>{me.emoji}</div>
            <MonoLabel style={{ color: ACCENT_DEEP, marginTop: 4 }}>you</MonoLabel>
            <div style={{
              fontFamily: DISPLAY, fontSize: 18, fontWeight: 500,
              color: INK, marginTop: 2,
            }}>{me.ko}</div>
          </div>
          <div style={{
            fontFamily: SERIF, fontStyle: 'italic',
            fontSize: 26, color: ACCENT,
          }}>&amp;</div>
          <div style={{ textAlign: 'center', flex: 1 }}>
            <div style={{ fontSize: 48 }}>{best.emoji}</div>
            <MonoLabel style={{ color: ACCENT_DEEP, marginTop: 4 }}>match</MonoLabel>
            <div style={{
              fontFamily: DISPLAY, fontSize: 18, fontWeight: 500,
              color: INK, marginTop: 2,
            }}>{best.ko}</div>
          </div>
        </div>

        <div style={{
          marginTop: 16, textAlign: 'center',
          fontFamily: SERIF, fontStyle: 'italic', fontSize: 28,
          color: ACCENT_DEEP, fontWeight: 500,
        }}>
          94 <span style={{ fontSize: 16 }}>점</span>
        </div>
        <div style={{
          marginTop: 4, textAlign: 'center', fontSize: 13,
          color: INK_SOFT, fontFamily: SANS, lineHeight: 1.6,
        }}>
          서로의 분위기를 가장 잘 보완하는 조합이에요.<br/>
          곁에 있으면 자연스럽게 편안해져요.
        </div>
      </div>

      {/* challenging */}
      <div style={{
        marginTop: 14, padding: '18px 20px', borderRadius: 22,
        background: CARD, border: `1px solid ${LINE}`,
      }}>
        <MonoLabel style={{ color: MUTED }}>마음 써야 할</MonoLabel>
        <div style={{
          marginTop: 10, display: 'flex', alignItems: 'center', gap: 14,
        }}>
          <div style={{ fontSize: 42 }}>{worst.emoji}</div>
          <div style={{ flex: 1 }}>
            <div style={{
              fontFamily: DISPLAY, fontSize: 20, fontWeight: 500,
              letterSpacing: -0.4, color: INK,
            }}>{worst.ko}</div>
            <div style={{ marginTop: 2, fontSize: 12, color: MUTED, fontFamily: SANS }}>{worst.tag}</div>
          </div>
          <div style={{
            fontFamily: SERIF, fontStyle: 'italic',
            fontSize: 22, color: MUTED,
          }}>42</div>
        </div>
      </div>

      {/* all 10 */}
      <div style={{ marginTop: 24 }}>
        <MonoLabel style={{ color: ACCENT }}>all · 10 · types</MonoLabel>
        <div style={{
          marginTop: 12, display: 'grid',
          gridTemplateColumns: 'repeat(5, 1fr)', gap: 8,
        }}>
          {ANIMALS.map(an => {
            const isMe = an.id === me.id;
            const isBest = an.id === best.id;
            return (
              <div key={an.id} style={{
                aspectRatio: '1/1.2', borderRadius: 14,
                background: isMe ? ACCENT : isBest ? SAGE_SOFT : CARD,
                border: `1px solid ${isBest ? 'rgba(168,184,154,0.5)' : LINE}`,
                display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
                gap: 3,
              }}>
                <div style={{ fontSize: 22 }}>{an.emoji}</div>
                <div style={{
                  fontSize: 9.5, fontWeight: 500,
                  color: isMe ? '#FFF8EE' : INK,
                  letterSpacing: -0.2, fontFamily: SANS,
                }}>{an.ko.replace('상','')}</div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

// ──────────────── SHARE ────────────────
function Share({ result, photo, onBack }) {
  const a = byId(result.id);
  return (
    <div style={{
      height: '100%', background: `linear-gradient(180deg, ${PAPER2} 0%, ${BLUSH} 100%)`,
      color: INK,
      padding: '56px 22px 24px', display: 'flex', flexDirection: 'column',
    }}>
      <button onClick={onBack} style={topBtn}>✕ 닫기</button>

      <div style={{ marginTop: 18 }}>
        <MonoLabel style={{ color: ACCENT }}>share · card</MonoLabel>
        <div style={{
          marginTop: 8,
          fontFamily: DISPLAY, fontWeight: 500, fontSize: 26,
          letterSpacing: -0.6, color: INK,
        }}>
          <SerifWord style={{ fontSize: 28 }}>소중한</SerifWord> 친구에게
        </div>
      </div>

      {/* share card */}
      <div style={{
        marginTop: 22, background: CARD, color: INK, borderRadius: 26,
        padding: '22px', position: 'relative', overflow: 'hidden',
        boxShadow: '0 20px 40px rgba(62,45,35,0.14)',
      }}>
        <div style={{
          position: 'absolute', inset: 8, border: `1px solid ${ACCENT}44`,
          borderRadius: 20, pointerEvents: 'none',
        }}/>

        <div style={{ display: 'flex', justifyContent: 'space-between', position: 'relative' }}>
          <MonoLabel style={{ color: ACCENT }}>animal · face</MonoLabel>
          <MonoLabel style={{ color: ACCENT }}>{Math.round(result.score)}% match</MonoLabel>
        </div>
        <div style={{
          marginTop: 16, display: 'flex', gap: 14, alignItems: 'center', position: 'relative',
        }}>
          <div style={{
            width: 96, height: 120, borderRadius: 14, overflow: 'hidden',
            background: PAPER2,
            boxShadow: '0 6px 16px rgba(62,45,35,0.15)',
          }}>
            <img src={photo} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }}/>
          </div>
          <div style={{ fontSize: 58 }}>{a.emoji}</div>
        </div>
        <div style={{
          marginTop: 16, position: 'relative',
          fontFamily: DISPLAY, fontSize: 38, fontWeight: 500,
          letterSpacing: -1, lineHeight: 1, color: INK,
        }}>
          {a.ko.replace('상', '')}<span style={{ color: ACCENT }}>상</span>
        </div>
        <div style={{
          marginTop: 8, fontSize: 13, color: INK_SOFT, fontFamily: SANS,
          position: 'relative',
        }}>{a.tag}</div>
        <div style={{
          marginTop: 14, paddingTop: 12,
          borderTop: `1px dashed ${LINE_STRONG}`,
          fontFamily: MONO, fontSize: 10, color: MUTED, letterSpacing: 1,
          display: 'flex', justifyContent: 'space-between', position: 'relative',
        }}>
          <span>{a.id.toUpperCase()}-{String(Math.round(result.score * 7)).padStart(4,'0')}</span>
          <span>animalface.kr</span>
        </div>
      </div>

      <div style={{ marginTop: 'auto', paddingTop: 20 }}>
        <div style={{
          display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 10, marginBottom: 14,
        }}>
          {[
            { l: '카톡', e: '💬' },
            { l: '링크', e: '🔗' },
            { l: '저장', e: '💾' },
            { l: '더보기', e: '⋯' },
          ].map((it, i) => (
            <button key={i} style={{
              border: `1px solid ${LINE_STRONG}`, background: CARD,
              borderRadius: 18, padding: '14px 0', color: INK, cursor: 'pointer',
              display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6,
              fontSize: 11.5, letterSpacing: -0.2,
              fontFamily: SANS,
            }}>
              <span style={{ fontSize: 22 }}>{it.e}</span>
              {it.l}
            </button>
          ))}
        </div>
        <button style={{
          ...actionBtn(true),
          width: '100%',
        }}>처음부터 다시하기 ✦</button>
      </div>
    </div>
  );
}

Object.assign(window, {
  Loading, ResultPoster, ResultEditorial, ResultTicket,
  Detail, Compatibility, Share, actionBtn, topBtn,
});
