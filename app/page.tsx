'use client';

import React, { useState } from 'react';
import HoloCard, { HCARDS } from '@/components/holo-card';
import { Starburst, Halftone, HoloBar, Burst, Bubble, SiteNav } from '@/components/brand-primitives';

/* ── Hero ────────────────────────────────────────────────────── */

function Hero() {
  return (
    <section style={{
      position: 'relative',
      background: 'radial-gradient(ellipse at 30% 30%, #324a6a 0%, #1a2640 45%, #0a0f1c 100%)',
      overflow: 'hidden', padding: '70px 36px 140px',
    }}>
      {/* Atomic grid floor */}
      <div aria-hidden style={{
        position: 'absolute', left: 0, right: 0, bottom: 0, height: 320,
        background: 'repeating-linear-gradient(90deg, rgba(232,97,46,0.4) 0 1px, transparent 1px 50px), repeating-linear-gradient(0deg, rgba(232,97,46,0.4) 0 1px, transparent 1px 36px)',
        transform: 'perspective(700px) rotateX(72deg)', transformOrigin: 'bottom',
        maskImage: 'linear-gradient(to top, #000 30%, transparent 100%)',
      }} />
      {/* Sun glow */}
      <div aria-hidden style={{
        position: 'absolute', left: '50%', bottom: 80, width: 600, height: 600,
        transform: 'translateX(-50%)',
        background: 'radial-gradient(circle, rgba(232,97,46,0.35) 0%, rgba(232,97,46,0.1) 40%, transparent 70%)',
        pointerEvents: 'none',
      }} />
      <Starburst size={900} color="rgba(254,244,216,0.08)" count={56} style={{ position: 'absolute', right: -200, top: -200 }} />
      <Starburst size={500} color="rgba(123,224,196,0.10)" count={36} style={{ position: 'absolute', left: -160, bottom: 60 }} />
      <Halftone opacity={0.06} color="255,255,255" />

      <div style={{
        position: 'relative', zIndex: 2, maxWidth: 1320, margin: '0 auto',
        display: 'grid', gridTemplateColumns: '1.05fr 1fr', gap: 50, alignItems: 'center',
      }}>
        {/* Left — copy */}
        <div style={{ position: 'relative' }}>
          <div style={{
            display: 'inline-flex', alignItems: 'center', gap: 10,
            background: '#fef4d8', color: '#0d1116',
            border: '2px solid #0d1116', padding: '5px 12px 4px',
            fontFamily: 'var(--font-jetbrains-mono), "JetBrains Mono", monospace',
            fontSize: 11, letterSpacing: '0.22em',
            boxShadow: '3px 3px 0 #e8612e', marginBottom: 26,
            transform: 'rotate(-2deg)',
          }}>
            <span style={{ width: 8, height: 8, background: '#c0312a', borderRadius: '50%' }} />
            ISSUE #001 · NEW THIS WEEK
          </div>

          <h1 style={{
            margin: 0, fontFamily: 'var(--font-bowlby), "Bowlby One SC", sans-serif',
            fontSize: 'clamp(64px, 8vw, 112px)', lineHeight: 0.88,
            color: '#fef4d8', letterSpacing: '-0.005em',
          }}>
            <span style={{
              display: 'block', color: '#7a8696',
              fontSize: 'clamp(20px, 2.5vw, 36px)', letterSpacing: '0.18em',
              textTransform: 'uppercase', marginBottom: 8,
              fontFamily: 'var(--font-oswald), "Oswald", sans-serif', fontWeight: 500,
              textDecoration: 'line-through', textDecorationColor: '#c0312a', textDecorationThickness: 4,
            }}>Your resume is</span>
            <span style={{
              display: 'inline-block', background: '#fef4d8', color: '#0d1116',
              padding: '0 14px 4px', transform: 'rotate(-1.5deg)',
              boxShadow: '8px 8px 0 #e8612e', marginRight: 14,
            }}>BORING.</span>
            <br />
            <span style={{ color: '#7be0c4', textShadow: '7px 7px 0 #c0312a' }}>YOUR CARD</span>
            <br />
            <span style={{ color: '#e8612e', textShadow: '7px 7px 0 #0d1116' }}>ISN&apos;T.</span>
          </h1>

          <p style={{
            color: '#cdd5e2', fontFamily: 'var(--font-dm-sans), "DM Sans", system-ui, sans-serif',
            fontSize: 19, lineHeight: 1.5, maxWidth: 520, marginTop: 32,
          }}>
            Job hunting is a slog. So we made a press that takes your resume
            and stamps it into a one-of-one trading card — foil border, dumb
            ability text, the works. Trade with friends. Open a pack. Touch grass.
          </p>

          <div style={{ display: 'flex', gap: 16, marginTop: 38, alignItems: 'center', flexWrap: 'wrap' }}>
            <a href="/forge" style={{
              background: '#7be0c4', color: '#0d1116',
              border: '3px solid #0d1116',
              boxShadow: '6px 6px 0 #fef4d8, 6px 6px 0 1px #0d1116',
              padding: '16px 28px',
              fontFamily: 'var(--font-bowlby), "Bowlby One SC", sans-serif',
              fontSize: 20, letterSpacing: '0.06em', textDecoration: 'none',
              transform: 'rotate(-1deg)', display: 'inline-block',
            }}>FORGE MY CARD →</a>
            <a href="#pack" style={{
              fontFamily: 'var(--font-bowlby), "Bowlby One SC", sans-serif',
              fontSize: 18, letterSpacing: '0.04em', color: '#fef4d8',
              textDecoration: 'none', borderBottom: '3px solid #e8612e', padding: '4px 0',
            }}>Or rip a pack →</a>
          </div>

          <Bubble text="WAIT. THE WHOLE COVER LETTER… IS THIS?!" style={{ right: -60, top: 8, transform: 'rotate(4deg)' }} />
        </div>

        {/* Right — fanned cards */}
        <div style={{ position: 'relative', height: 620 }}>
          <div aria-hidden style={{
            position: 'absolute', left: '50%', top: '48%', width: 540, height: 540,
            transform: 'translate(-50%, -50%)', borderRadius: '50%',
            border: '2px dashed rgba(123,224,196,0.4)',
            animation: 'spin-slow 60s linear infinite',
          }} />
          <div aria-hidden style={{
            position: 'absolute', left: '50%', top: '48%', width: 400, height: 400,
            transform: 'translate(-50%, -50%)', borderRadius: '50%',
            border: '1px solid rgba(232,97,46,0.5)',
          }} />
          <Starburst size={560} color="rgba(254,244,216,0.18)" count={36}
            style={{ position: 'absolute', left: '50%', top: '48%', transform: 'translate(-50%, -50%)' }} />

          <Burst text="BLAM!" color="#e8612e" textColor="#fef4d8" size={200} rotation={-12} style={{ left: -40, top: 30 }} />
          <Burst text="POW!" color="#7be0c4" size={150} rotation={14} style={{ right: -20, bottom: 70 }} />
          <Burst text="HOLO!" color="#fef4d8" size={130} rotation={6} style={{ right: 60, top: -10 }} />

          <div style={{
            position: 'absolute', left: '50%', top: '50%',
            transform: 'translate(-50%, -50%)',
            display: 'flex', alignItems: 'flex-end',
          }}>
            {(['compiler', 'wizard', 'regex'] as const).map((k, i) => {
              const rots = [-14, 0, 14];
              return (
                <div key={k} style={{
                  marginLeft: i === 0 ? 0 : -170,
                  transform: `rotate(${rots[i]}deg) translateY(${Math.abs(rots[i]) * 1.3}px)`,
                  transformOrigin: 'bottom center',
                  filter: 'drop-shadow(0 30px 30px rgba(0,0,0,0.6))',
                  animation: i === 1 ? 'float-card 4s ease-in-out infinite' : 'none',
                }}>
                  <HoloCard {...HCARDS[k]} />
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Ticker */}
      <div style={{
        position: 'relative', marginTop: 70,
        background: '#fef4d8', color: '#0d1116',
        border: '3px solid #0d1116', boxShadow: '6px 6px 0 #e8612e',
        padding: '12px 0', transform: 'rotate(-0.6deg)',
        overflow: 'hidden', maxWidth: 1380,
      }}>
        <div style={{
          display: 'flex', gap: 60, whiteSpace: 'nowrap',
          fontFamily: 'var(--font-bowlby), "Bowlby One SC", sans-serif',
          fontSize: 20, letterSpacing: '0.04em',
          animation: 'marquee 32s linear infinite',
        }}>
          {[0, 1].map(n => (
            <React.Fragment key={n}>
              <span>★ JOB HUNTING IS BORING ★</span>
              <span style={{ color: '#e8612e' }}>★ TRADING CARDS ARE FUN ★</span>
              <span>★ MINT YOUR LEGEND ★</span>
              <span style={{ color: '#c0312a' }}>★ HOLO FOIL GUARANTEED ★</span>
              <span>★ 4,210 CARDS PRESSED ★</span>
              <span style={{ color: '#1f8fbf' }}>★ SERIES II OUT NOW ★</span>
            </React.Fragment>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ── Versus ──────────────────────────────────────────────────── */

function Versus() {
  return (
    <section style={{ position: 'relative', background: '#fef4d8', padding: '90px 36px 100px', overflow: 'hidden', color: '#0d1116' }}>
      <Starburst size={400} color="#0d1116" opacity={0.05} count={36} style={{ position: 'absolute', left: -120, top: 60 }} />
      <Starburst size={400} color="#e8612e" opacity={0.14} count={36} style={{ position: 'absolute', right: -120, bottom: 0 }} />
      <Halftone opacity={0.06} />

      <div style={{ position: 'relative', maxWidth: 1240, margin: '0 auto', textAlign: 'center' }}>
        <div style={{ fontFamily: 'var(--font-jetbrains-mono), "JetBrains Mono", monospace', fontSize: 11, letterSpacing: '0.32em', color: '#c0312a' }}>
          § 01 · THE THESIS
        </div>
        <h2 style={{
          margin: '10px 0 60px',
          fontFamily: 'var(--font-bowlby), "Bowlby One SC", sans-serif',
          fontSize: 'clamp(40px, 6vw, 72px)', lineHeight: 0.92,
        }}>WHICH WOULD YOU<br />RATHER <span style={{ color: '#e8612e', textShadow: '5px 5px 0 #0d1116' }}>HAND OVER?</span></h2>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 120px 1fr', gap: 30, alignItems: 'stretch' }}>
          {/* Resume side */}
          <div style={{
            background: '#fff', border: '3px solid #0d1116', boxShadow: '6px 6px 0 #0d1116',
            padding: '30px 26px', textAlign: 'left', position: 'relative', transform: 'rotate(-1deg)',
          }}>
            <div style={{
              position: 'absolute', left: 14, top: -14, background: '#7a8696', color: '#fef4d8',
              padding: '4px 12px', border: '2px solid #0d1116',
              fontFamily: 'var(--font-bowlby), "Bowlby One SC", sans-serif', fontSize: 14, letterSpacing: '0.08em',
            }}>RESUME.PDF</div>
            <div style={{ fontFamily: "'Times New Roman', serif", color: '#3a4c60', lineHeight: 1.55, fontSize: 13 }}>
              <div style={{ fontWeight: 700, fontSize: 18, marginBottom: 2 }}>Jane R. Doe</div>
              <div style={{ fontStyle: 'italic' }}>Senior Software Engineer</div>
              <div style={{ marginTop: 14, fontWeight: 700, borderBottom: '1px solid #7a8696', paddingBottom: 2 }}>EXPERIENCE</div>
              <div style={{ marginTop: 6 }}>
                <strong>Stripe</strong> — Senior Engineer, 2021–2025<br />
                · Spearheaded mission-critical synergies across cross-functional verticals.<br />
                · Owned strategic outcomes via data-driven frameworks.<br />
                · Drove 12% YoY uplift in downstream OKRs.
              </div>
              <div style={{ marginTop: 12 }}>
                <strong>Acme Corp</strong> — Engineer II, 2019–2021<br />
                · Wrote some code. Attended many meetings.
              </div>
              <div style={{ marginTop: 12, fontWeight: 700, borderBottom: '1px solid #7a8696', paddingBottom: 2 }}>SKILLS</div>
              <div style={{ marginTop: 4 }}>Python, Java, SQL, Excel, &quot;Communication&quot;.</div>
            </div>
            <div style={{
              position: 'absolute', right: 18, bottom: 16,
              fontFamily: 'var(--font-jetbrains-mono), "JetBrains Mono", monospace',
              fontSize: 10, letterSpacing: '0.2em', color: '#7a8696',
            }}>PAGE 1 / 4</div>
            <Burst text="ZZZ" color="#7a8696" textColor="#fef4d8" size={100} rotation={12} style={{ right: -30, top: -30 }} />
          </div>

          {/* VS */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <div style={{
              width: 120, height: 120, background: '#0d1116', color: '#fef4d8',
              display: 'grid', placeItems: 'center', borderRadius: '50%',
              fontFamily: 'var(--font-bowlby), "Bowlby One SC", sans-serif', fontSize: 44,
              border: '4px solid #e8612e', boxShadow: '0 0 0 4px #0d1116',
              transform: 'rotate(-6deg)',
            }}>VS</div>
          </div>

          {/* Card side */}
          <div style={{
            background: '#0d1116', color: '#fef4d8',
            border: '3px solid #0d1116', boxShadow: '6px 6px 0 #e8612e',
            padding: '30px 26px', position: 'relative',
            transform: 'rotate(1.5deg)', display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>
            <div style={{ position: 'absolute', right: 14, top: -14, background: '#7be0c4', color: '#0d1116', padding: '4px 12px', border: '2px solid #0d1116', fontFamily: 'var(--font-bowlby), "Bowlby One SC", sans-serif', fontSize: 14, letterSpacing: '0.08em' }}>JANE.CARD</div>
            <div style={{ transform: 'scale(0.78)' }}>
              <HoloCard {...HCARDS.wizard} name="JANE DOE" subtitle="Class · Mage"
                ability="Refactors anything you point at. Costs one weekend."
                cardNo="011/050" />
            </div>
            <Burst text="HOLO!" color="#e8612e" size={110} rotation={-14} style={{ left: -30, bottom: -30 }} />
          </div>
        </div>
      </div>
    </section>
  );
}

/* ── How it works ────────────────────────────────────────────── */

const HOW_STEPS = [
  { n: '01', t: 'DROP YOUR RESUME', d: 'PDF, DOCX, or paste. Our parser doesn\'t care about Word formatting hell.', color: '#e8612e', burst: 'PLOP!', rot: -1.5 },
  { n: '02', t: 'PICK YOUR CLASS', d: 'Compiler Daemon? Frontend Mage? DevOps Warlord? We\'ll suggest one.', color: '#7be0c4', burst: 'ZAP!', rot: 1 },
  { n: '03', t: 'PRESS THE CARD', d: 'Foil border, chunky name plate, dumb ability text. One-of-one. Shareable.', color: '#fef4d8', burst: 'POW!', rot: -1 },
] as const;

function How() {
  return (
    <section id="how" style={{ background: '#0d1116', color: '#fef4d8', padding: '100px 36px 110px', position: 'relative', overflow: 'hidden' }}>
      <Starburst size={700} color="#e8612e" opacity={0.10} count={48} style={{ position: 'absolute', left: -200, top: -100 }} />
      <Halftone opacity={0.08} color="255,255,255" />

      <div style={{ position: 'relative', maxWidth: 1320, margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: 60 }}>
          <div style={{ fontFamily: 'var(--font-jetbrains-mono), "JetBrains Mono", monospace', fontSize: 11, letterSpacing: '0.32em', color: '#7be0c4' }}>
            § 02 · THREE PANELS
          </div>
          <h2 style={{
            margin: '10px 0 0',
            fontFamily: 'var(--font-bowlby), "Bowlby One SC", sans-serif',
            fontSize: 'clamp(48px, 6vw, 80px)', lineHeight: 0.92,
            textShadow: '5px 5px 0 #e8612e',
          }}>HOW IT WORKS.</h2>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 28 }}>
          {HOW_STEPS.map(p => (
            <div key={p.n} style={{
              background: '#fef4d8', color: '#0d1116',
              border: '3px solid #0d1116', boxShadow: `8px 8px 0 ${p.color}`,
              padding: '30px 26px 26px', position: 'relative',
              transform: `rotate(${p.rot}deg)`,
            }}>
              <Burst text={p.burst} color={p.color} size={90} rotation={-14} style={{ right: -16, top: -28 }} />
              <div style={{
                fontFamily: 'var(--font-bowlby), "Bowlby One SC", sans-serif',
                fontSize: 64, color: p.color, textShadow: '4px 4px 0 #0d1116', lineHeight: 0.9,
              }}>{p.n}</div>
              <div style={{ fontFamily: 'var(--font-bowlby), "Bowlby One SC", sans-serif', fontSize: 26, marginTop: 14, lineHeight: 1 }}>{p.t}.</div>
              <div style={{ fontFamily: 'var(--font-dm-sans), "DM Sans", system-ui, sans-serif', fontSize: 15, lineHeight: 1.55, marginTop: 12, color: '#3a4c60' }}>{p.d}</div>
              <div style={{
                marginTop: 20, paddingTop: 14, borderTop: '2px dashed #c4b394',
                display: 'flex', justifyContent: 'space-between',
                fontFamily: 'var(--font-jetbrains-mono), "JetBrains Mono", monospace',
                fontSize: 10, letterSpacing: '0.18em', color: '#7a6646',
              }}>
                <span>PANEL {p.n}</span><span>→</span>
              </div>
            </div>
          ))}
        </div>

        <div style={{ textAlign: 'center', marginTop: 60 }}>
          <a href="/forge" style={{
            display: 'inline-block', background: '#e8612e', color: '#0d1116',
            border: '3px solid #0d1116', boxShadow: '6px 6px 0 #fef4d8, 6px 6px 0 1px #0d1116',
            padding: '16px 32px',
            fontFamily: 'var(--font-bowlby), "Bowlby One SC", sans-serif',
            fontSize: 20, letterSpacing: '0.06em', textDecoration: 'none',
            transform: 'rotate(-1deg)',
          }}>START MINTING →</a>
        </div>
      </div>
    </section>
  );
}

/* ── Roster ──────────────────────────────────────────────────── */

const COMMUNITY = [
  { handle: '@mira_kovic', role: 'Compiler Eng · ETH Zürich', card: 'compiler' as const, trades: 42 },
  { handle: '@dmytro', role: 'SRE · Hetzner', card: 'baron' as const, trades: 88 },
  { handle: '@a.shah', role: 'FE Lead · Stripe alum', card: 'wizard' as const, trades: 21 },
  { handle: '@nullptr_kid', role: 'Junior · Bootcamp \'24', card: 'nullptr' as const, trades: 3 },
];

const ROTS = [-2, 1.5, -1, 2];

function RosterCard({ c, i }: { c: typeof COMMUNITY[number]; i: number }) {
  const [hovered, setHovered] = useState(false);
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
      <div
        style={{
          transform: hovered ? 'rotate(0deg) translateY(-6px)' : `rotate(${ROTS[i]}deg)`,
          transition: 'transform 0.25s ease-out',
        }}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
      >
        <HoloCard {...HCARDS[c.card]} />
      </div>
      <div style={{ background: '#fef4d8', border: '2px solid #0d1116', boxShadow: '4px 4px 0 #e8612e', padding: '10px 12px' }}>
        <div style={{ fontFamily: 'var(--font-bowlby), "Bowlby One SC", sans-serif', fontSize: 16 }}>{c.handle}</div>
        <div style={{ fontFamily: 'var(--font-dm-sans), "DM Sans", system-ui, sans-serif', fontSize: 12, color: '#3a4c60', marginTop: 2 }}>{c.role}</div>
        <div style={{
          marginTop: 6, fontFamily: 'var(--font-jetbrains-mono), "JetBrains Mono", monospace',
          fontSize: 10, letterSpacing: '0.12em', color: '#7a6646',
          display: 'flex', justifyContent: 'space-between',
        }}>
          <span>{c.trades} TRADES</span>
          <span style={{ color: '#c0312a' }}>OFFER →</span>
        </div>
      </div>
    </div>
  );
}

function Roster() {
  return (
    <section id="roster" style={{
      background: '#7be0c4', color: '#0d1116',
      padding: '90px 36px 110px', position: 'relative', overflow: 'hidden',
      borderTop: '3px solid #0d1116', borderBottom: '3px solid #0d1116',
    }}>
      <Halftone opacity={0.14} />
      <Starburst size={400} color="#0d1116" opacity={0.06} count={36} style={{ position: 'absolute', right: -120, top: -80 }} />

      <div style={{ position: 'relative', maxWidth: 1320, margin: '0 auto' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 50, gap: 30, flexWrap: 'wrap' }}>
          <div>
            <div style={{ fontFamily: 'var(--font-jetbrains-mono), "JetBrains Mono", monospace', fontSize: 11, letterSpacing: '0.32em', color: '#c0312a' }}>
              § 03 · TODAY&apos;S PULLS
            </div>
            <h2 style={{
              margin: '10px 0 0',
              fontFamily: 'var(--font-bowlby), "Bowlby One SC", sans-serif',
              fontSize: 'clamp(40px, 5vw, 64px)', lineHeight: 0.95,
              textShadow: '4px 4px 0 #fef4d8',
            }}>THE ROSTER.</h2>
          </div>
          <a href="/forge" style={{
            background: '#0d1116', color: '#fef4d8',
            border: '2px solid #0d1116', boxShadow: '4px 4px 0 #fef4d8',
            padding: '10px 18px',
            fontFamily: 'var(--font-bowlby), "Bowlby One SC", sans-serif',
            fontSize: 14, letterSpacing: '0.06em', textDecoration: 'none',
          }}>GET YOUR CARD →</a>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 30 }}>
          {COMMUNITY.map((c, i) => (
            <RosterCard key={i} c={c} i={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

/* ── Pack teaser ─────────────────────────────────────────────── */

function PackTeaser() {
  return (
    <section id="pack" style={{
      background: 'radial-gradient(ellipse at 50% 30%, #324a6a 0%, #1a2640 50%, #0a0f1c 100%)',
      color: '#fef4d8', padding: '110px 36px 130px', position: 'relative', overflow: 'hidden',
    }}>
      <Starburst size={900} color="#e8612e" opacity={0.12} count={56} style={{ position: 'absolute', left: '50%', top: '10%', transform: 'translateX(-50%)' }} />
      <Halftone opacity={0.08} color="255,255,255" />

      <div style={{ position: 'relative', maxWidth: 1240, margin: '0 auto', display: 'grid', gridTemplateColumns: '1.1fr 1fr', gap: 60, alignItems: 'center' }}>
        <div>
          <div style={{ fontFamily: 'var(--font-jetbrains-mono), "JetBrains Mono", monospace', fontSize: 11, letterSpacing: '0.32em', color: '#7be0c4' }}>
            § 04 · DAILY DROP
          </div>
          <h2 style={{
            margin: '10px 0 0',
            fontFamily: 'var(--font-bowlby), "Bowlby One SC", sans-serif',
            fontSize: 'clamp(48px, 7vw, 90px)', lineHeight: 0.9,
            textShadow: '6px 6px 0 #e8612e',
          }}>RIP A PACK<br />EVERY DAY.</h2>
          <p style={{
            fontFamily: 'var(--font-dm-sans), "DM Sans", system-ui, sans-serif',
            fontSize: 18, lineHeight: 1.55, color: '#cdd5e2', marginTop: 22, maxWidth: 520,
          }}>
            Four cards. One foil guaranteed. Pulled from the same pool of real
            engineers. Streak resets at midnight, so don&apos;t blow it.
          </p>
          <div style={{ display: 'flex', gap: 14, marginTop: 30, flexWrap: 'wrap' }}>
            <a href="/forge" style={{
              background: '#e8612e', color: '#0d1116',
              border: '3px solid #0d1116',
              boxShadow: '6px 6px 0 #fef4d8, 6px 6px 0 1px #0d1116',
              padding: '14px 24px',
              fontFamily: 'var(--font-bowlby), "Bowlby One SC", sans-serif',
              fontSize: 18, letterSpacing: '0.06em', textDecoration: 'none',
              transform: 'rotate(-1deg)', display: 'inline-block',
            }}>OPEN TODAY&apos;S PACK →</a>
          </div>

          <div style={{
            display: 'flex', gap: 22, marginTop: 40, paddingTop: 24,
            borderTop: '1px dashed #3a4c60',
            fontFamily: 'var(--font-jetbrains-mono), "JetBrains Mono", monospace',
            fontSize: 11, letterSpacing: '0.18em', color: '#a8b6c7',
          }}>
            <div><span style={{ color: '#7be0c4', fontSize: 26, fontFamily: 'var(--font-bowlby), "Bowlby One SC", sans-serif', display: 'block' }}>4</span>CARDS / PACK</div>
            <div><span style={{ color: '#e8612e', fontSize: 26, fontFamily: 'var(--font-bowlby), "Bowlby One SC", sans-serif', display: 'block' }}>1</span>HOLO GUARANTEED</div>
            <div><span style={{ color: '#fef4d8', fontSize: 26, fontFamily: 'var(--font-bowlby), "Bowlby One SC", sans-serif', display: 'block' }}>7d</span>STREAK BONUS</div>
          </div>
        </div>

        {/* Floating pack */}
        <div style={{ position: 'relative', height: 520 }}>
          <Starburst size={580} color="rgba(254,244,216,0.2)" count={36} style={{ position: 'absolute', left: '50%', top: '50%', transform: 'translate(-50%, -50%)' }} />
          <div style={{
            position: 'absolute', left: '50%', top: '50%',
            transform: 'translate(-50%, -50%) rotate(-4deg)',
            width: 320, height: 460,
            background: 'linear-gradient(135deg, #0d1116 0%, #1a2230 50%, #0d1116 100%)',
            border: '3px solid #fef4d8', boxShadow: '10px 10px 0 #e8612e',
            animation: 'float-card 4s ease-in-out infinite',
          }}>
            <div style={{ position: 'absolute', inset: 12, background: 'linear-gradient(135deg, #c8f0e0, #b9e4ee, #d8c4f0, #fbd7e8, #ffe9c2, #c8e7d6, #b9d8ee)', padding: 4 }}>
              <div style={{ position: 'absolute', inset: 0, backgroundImage: 'repeating-linear-gradient(115deg, rgba(255,255,255,0.55) 0 2px, transparent 2px 10px)', mixBlendMode: 'screen' }} />
              <div style={{
                position: 'absolute', inset: 4, background: '#0d1116',
                display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'space-between',
                padding: '26px 18px',
              }}>
                <div style={{ fontFamily: 'var(--font-jetbrains-mono), "JetBrains Mono", monospace', fontSize: 10, letterSpacing: '0.32em', color: '#7be0c4' }}>
                  DAILY BOOSTER · IV
                </div>
                <div style={{ textAlign: 'center' }}>
                  <Starburst size={170} color="#e8612e" count={30} opacity={0.9} />
                  <div style={{
                    position: 'relative', marginTop: -112,
                    fontFamily: 'var(--font-bowlby), "Bowlby One SC", sans-serif',
                    fontSize: 40, color: '#fef4d8',
                    textShadow: '4px 4px 0 #c0312a', lineHeight: 0.9,
                  }}>ROSTER<br />.EXE</div>
                  <div style={{
                    marginTop: 10,
                    fontFamily: 'var(--font-bowlby), "Bowlby One SC", sans-serif',
                    fontSize: 16, letterSpacing: '0.06em', color: '#7be0c4',
                  }}>SERIES II</div>
                </div>
                <div style={{
                  width: '100%', display: 'flex', justifyContent: 'space-between',
                  fontFamily: 'var(--font-jetbrains-mono), "JetBrains Mono", monospace',
                  fontSize: 9, letterSpacing: '0.22em', color: '#7a8696',
                }}>
                  <span>4 CARDS</span><span>1 HOLO</span>
                </div>
              </div>
            </div>
          </div>
          <Burst text="RIP IT!" color="#7be0c4" size={150} rotation={-12} style={{ right: -10, top: 30 }} />
          <Burst text="FOIL!" color="#e8612e" textColor="#fef4d8" size={120} rotation={10} style={{ left: -20, bottom: 40 }} />
        </div>
      </div>
    </section>
  );
}

/* ── Final CTA ───────────────────────────────────────────────── */

function FinalCTA() {
  return (
    <section style={{
      background: '#e8612e', color: '#0d1116',
      padding: '100px 36px 110px', position: 'relative', overflow: 'hidden',
      borderTop: '3px solid #0d1116',
    }}>
      <Halftone opacity={0.18} />
      <Starburst size={500} color="#fef4d8" opacity={0.3} count={42} style={{ position: 'absolute', right: -160, top: -100 }} />
      <Starburst size={400} color="#0d1116" opacity={0.1} count={32} style={{ position: 'absolute', left: -100, bottom: -100 }} />

      <div style={{ position: 'relative', maxWidth: 1100, margin: '0 auto', textAlign: 'center' }}>
        <Burst text="DO IT!" color="#fef4d8" size={140} rotation={-12} style={{ left: '10%', top: -30 }} />
        <Burst text="FREE!" color="#7be0c4" size={120} rotation={10} style={{ right: '10%', top: 0 }} />

        <h2 style={{
          margin: 0, fontFamily: 'var(--font-bowlby), "Bowlby One SC", sans-serif',
          fontSize: 'clamp(64px, 10vw, 120px)', lineHeight: 0.9,
          color: '#0d1116', textShadow: '8px 8px 0 #fef4d8',
        }}>STILL HERE?</h2>
        <p style={{
          fontFamily: 'var(--font-dm-sans), "DM Sans", system-ui, sans-serif',
          fontSize: 20, lineHeight: 1.5, color: '#0d1116',
          marginTop: 26, maxWidth: 560, marginLeft: 'auto', marginRight: 'auto',
        }}>
          Go on. Make the worst part of your career the best-looking card in the binder.
        </p>
        <a href="/forge" style={{
          display: 'inline-block', marginTop: 38,
          background: '#0d1116', color: '#fef4d8',
          border: '3px solid #fef4d8',
          boxShadow: '8px 8px 0 #c0312a, 8px 8px 0 1px #fef4d8',
          padding: '20px 36px',
          fontFamily: 'var(--font-bowlby), "Bowlby One SC", sans-serif',
          fontSize: 24, letterSpacing: '0.06em', textDecoration: 'none',
          transform: 'rotate(-1deg)',
        }}>MINT MY CARD NOW →</a>
      </div>
    </section>
  );
}

/* ── Footer ──────────────────────────────────────────────────── */

function Footer() {
  return (
    <footer style={{ background: '#0d1116', color: '#fef4d8', padding: '40px 36px 28px' }}>
      <HoloBar height={4} />
      <div style={{
        maxWidth: 1320, margin: '30px auto 0',
        display: 'flex', justifyContent: 'space-between', alignItems: 'center',
        flexWrap: 'wrap', gap: 20,
        fontFamily: 'var(--font-jetbrains-mono), "JetBrains Mono", monospace',
        fontSize: 10, letterSpacing: '0.22em', color: '#6e7d8c',
      }}>
        <span>© 2026 ROSTER.EXE · BUILT FOR THE BORED · MMXXVI</span>
        <span>BUILD 0.42.1 · FOIL-STAMPED</span>
      </div>
    </footer>
  );
}

/* ── Page ────────────────────────────────────────────────────── */

export default function LandingPage() {
  return (
    <>
      <SiteNav />
      <Hero />
      <Versus />
      <How />
      <Roster />
      <PackTeaser />
      <FinalCTA />
      <Footer />
    </>
  );
}
