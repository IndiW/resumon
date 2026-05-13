'use client';

import { useState, useTransition, useRef } from 'react';
import { parseResume } from '@/lib/resume-parser';
import { encodeCard } from '@/lib/url-codec';
import { generateImagePrompt } from '@/lib/image-prompt';
import { generateHp } from '@/lib/hp';
import { CardDraft, CardData } from '@/lib/types';
import CardAnimator from './card-animator';
import { Starburst, Halftone, Burst, SiteNav } from './brand-primitives';

type Step = 'upload' | 'review' | 'share';
const STEPS: Step[] = ['upload', 'review', 'share'];

function compressImage(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    const reader = new FileReader();
    reader.onerror = reject;
    reader.onload = (e) => {
      img.src = e.target?.result as string;
      img.onerror = reject;
      img.onload = () => {
        const MAX = 420;
        let { width, height } = img;
        if (width > height) {
          if (width > MAX) { height = Math.round((height * MAX) / width); width = MAX; }
        } else {
          if (height > MAX) { width = Math.round((width * MAX) / height); height = MAX; }
        }
        const canvas = document.createElement('canvas');
        canvas.width = width; canvas.height = height;
        canvas.getContext('2d')!.drawImage(img, 0, 0, width, height);
        resolve(canvas.toDataURL('image/jpeg', 0.72));
      };
    };
    reader.readAsDataURL(file);
  });
}

function UploadIcon() {
  return (
    <svg width="40" height="40" viewBox="0 0 40 40" fill="none" aria-hidden="true">
      <path d="M20 28V14M15 19l5-5 5 5" stroke="#e8612e" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M9 32h22" stroke="#c4b394" strokeWidth="2" strokeLinecap="round"/>
    </svg>
  );
}

function ImageIcon() {
  return (
    <svg width="40" height="40" viewBox="0 0 40 40" fill="none" aria-hidden="true">
      <rect x="5" y="8" width="30" height="24" rx="2" stroke="#e8612e" strokeWidth="2.5"/>
      <circle cx="14" cy="17" r="3.5" stroke="#c4b394" strokeWidth="2"/>
      <path d="M5 29l10-9 7 6 5-5 8 8" stroke="#c4b394" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  );
}

function Spinner() {
  return (
    <svg className="animate-spin" width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
      <circle cx="9" cy="9" r="7" stroke="#0d1116" strokeWidth="2" strokeOpacity="0.3"/>
      <path d="M16 9a7 7 0 00-7-7" stroke="#0d1116" strokeWidth="2" strokeLinecap="round"/>
    </svg>
  );
}

function StepBar({ currentIndex }: { currentIndex: number }) {
  const labels = ['UPLOAD', 'REVIEW', 'SHARE'];
  return (
    <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 0, marginBottom: 44 }}>
      {labels.map((s, i) => {
        const isDone = currentIndex > i;
        const isActive = currentIndex === i;
        return (
          <div key={s} style={{ display: 'flex', alignItems: 'center' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <div style={{
                width: 30, height: 30, borderRadius: '50%',
                background: isDone ? '#7be0c4' : isActive ? '#e8612e' : '#1e2d3d',
                color: isDone ? '#0d1116' : isActive ? '#0d1116' : '#6e7d8c',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontFamily: 'var(--font-bowlby), "Bowlby One SC", sans-serif', fontSize: 12,
                border: `2px solid ${isDone ? '#7be0c4' : isActive ? '#e8612e' : '#2a3340'}`,
                flexShrink: 0,
              }}>
                {isDone ? '✓' : i + 1}
              </div>
              <span style={{
                fontFamily: 'var(--font-jetbrains-mono), "JetBrains Mono", monospace',
                fontSize: 10, letterSpacing: '0.22em',
                color: isActive ? '#fef4d8' : isDone ? '#7be0c4' : '#6e7d8c',
              }}>{s}</span>
            </div>
            {i < 2 && (
              <div style={{ width: 40, height: 1, background: isDone ? '#7be0c4' : '#2a3340', margin: '0 14px' }} />
            )}
          </div>
        );
      })}
    </div>
  );
}

function PanelFooter({ n }: { n: string }) {
  return (
    <div style={{
      marginTop: 24, paddingTop: 16, borderTop: '2px dashed #c4b394',
      display: 'flex', justifyContent: 'space-between',
      fontFamily: 'var(--font-jetbrains-mono), "JetBrains Mono", monospace',
      fontSize: 10, letterSpacing: '0.18em', color: '#7a6646',
    }}>
      <span>PANEL {n}</span>
      <span>→</span>
    </div>
  );
}

function ErrorBox({ msg }: { msg: string }) {
  return (
    <div style={{
      fontFamily: 'var(--font-jetbrains-mono), "JetBrains Mono", monospace',
      fontSize: 11, letterSpacing: '0.12em', color: '#c0312a',
      padding: '8px 12px', border: '1px solid #c0312a',
      background: 'rgba(192,49,42,0.06)', marginBottom: 16,
    }} role="alert">{msg}</div>
  );
}

export default function GenerationWizard() {
  const [step, setStep] = useState<Step>('upload');
  const [inputMode, setInputMode] = useState<'pdf' | 'text'>('pdf');
  const [textContent, setTextContent] = useState('');
  const [pdfFile, setPdfFile] = useState<File | null>(null);
  const [isDragOver, setIsDragOver] = useState(false);
  const [draft, setDraft] = useState<CardDraft | null>(null);
  const [artwork, setArtwork] = useState<string | null>(null);
  const [cardData, setCardData] = useState<CardData | null>(null);
  const [shareUrl, setShareUrl] = useState('');
  const [copied, setCopied] = useState(false);
  const [promptCopied, setPromptCopied] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isParsing, startParsing] = useTransition();
  const artworkInputRef = useRef<HTMLInputElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  function handleDragOver(e: React.DragEvent) {
    e.preventDefault();
    setIsDragOver(true);
  }
  function handleDragLeave(e: React.DragEvent) {
    if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setIsDragOver(false);
  }
  function handleDrop(e: React.DragEvent) {
    e.preventDefault();
    setIsDragOver(false);
    const f = e.dataTransfer.files?.[0];
    if (f?.type === 'application/pdf') setPdfFile(f);
  }

  async function handleExtract() {
    setError(null);
    let content = '';
    let isPdf = false;
    if (inputMode === 'pdf') {
      if (!pdfFile) { setError('Please upload a PDF file.'); return; }
      const arrayBuffer = await pdfFile.arrayBuffer();
      content = Buffer.from(arrayBuffer).toString('base64');
      isPdf = true;
    } else {
      content = textContent.trim();
      if (content.length < 50) { setError('Please paste more resume content.'); return; }
    }
    startParsing(async () => {
      const result = await parseResume(content, isPdf);
      if (!result.success) { setError(result.error); return; }
      setDraft(result.data);
      setStep('review');
    });
  }

  function handleDraftChange<K extends keyof CardDraft>(key: K, value: CardDraft[K]) {
    setDraft((d) => d ? { ...d, [key]: value } : d);
  }
  function handleSkillChange(index: number, value: string) {
    if (!draft) return;
    const skills = [...draft.skills] as [string, string, string, string];
    skills[index] = value;
    setDraft({ ...draft, skills });
  }
  async function handleArtworkUpload(file: File) {
    const compressed = await compressImage(file);
    setArtwork(compressed);
  }
  function handleBuildCard() {
    if (!draft || !artwork) { setError('Upload an image to continue.'); return; }
    setError(null);
    const data: CardData = { ...draft, hp: generateHp(draft.name), artworkDataUrl: artwork };
    setCardData(data);
    const encoded = encodeCard(data);
    setShareUrl(`${window.location.origin}/card/${encoded}`);
    setStep('share');
  }
  async function handleCopy() {
    await navigator.clipboard.writeText(shareUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  }
  async function handleCopyPrompt() {
    if (!draft) return;
    await navigator.clipboard.writeText(generateImagePrompt(draft.jobTitle));
    setPromptCopied(true);
    setTimeout(() => setPromptCopied(false), 2500);
  }
  function handleReset() {
    setStep('upload'); setDraft(null); setArtwork(null);
    setCardData(null); setShareUrl(''); setError(null);
    setTextContent(''); setPdfFile(null);
  }

  const canExtract = inputMode === 'pdf' ? !!pdfFile : textContent.trim().length >= 50;
  const currentIndex = STEPS.indexOf(step);

  const panelBase = {
    background: '#fef4d8', color: '#0d1116',
    border: '3px solid #0d1116',
    padding: '34px 32px',
    width: '100%', margin: '0 auto',
    position: 'relative' as const,
  };

  const btnPrimary = (disabled: boolean) => ({
    background: disabled ? '#c4b394' : '#e8612e',
    color: '#0d1116',
    border: '3px solid #0d1116',
    boxShadow: disabled ? '4px 4px 0 #a09070' : '5px 5px 0 #0d1116',
    padding: '13px 24px',
    fontFamily: 'var(--font-bowlby), "Bowlby One SC", sans-serif',
    fontSize: 16, letterSpacing: '0.06em',
    cursor: disabled ? 'not-allowed' as const : 'pointer' as const,
    display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10,
    width: '100%',
  });

  const btnBack = {
    background: 'transparent', color: '#0d1116',
    border: '2px solid #c4b394',
    padding: '12px 16px', flex: 1,
    fontFamily: 'var(--font-bowlby), "Bowlby One SC", sans-serif',
    fontSize: 14, letterSpacing: '0.04em', cursor: 'pointer' as const,
  };

  return (
    <div style={{ minHeight: '100vh', background: '#0d1116' }}>
      <SiteNav />

      <div style={{ position: 'relative', padding: '60px 24px 80px' }}>
        <Starburst size={700} color="rgba(232,97,46,0.10)" count={48}
          style={{ position: 'absolute', right: -200, top: -80, pointerEvents: 'none' }} />
        <Starburst size={400} color="rgba(123,224,196,0.08)" count={30}
          style={{ position: 'absolute', left: -140, bottom: 40, pointerEvents: 'none' }} />
        <Halftone opacity={0.07} color="255,255,255" />

        <div style={{ position: 'relative', zIndex: 2 }}>
          <div style={{ textAlign: 'center', marginBottom: 8 }}>
            <div style={{ fontFamily: 'var(--font-jetbrains-mono), "JetBrains Mono", monospace', fontSize: 11, letterSpacing: '0.32em', color: '#7be0c4' }}>
              § FORGE · PRESS YOUR LEGEND
            </div>
          </div>
          <h1 style={{
            textAlign: 'center', marginBottom: 44,
            fontFamily: 'var(--font-bowlby), "Bowlby One SC", sans-serif',
            fontSize: 'clamp(36px, 6vw, 64px)', lineHeight: 0.92,
            color: '#fef4d8', textShadow: '5px 5px 0 #e8612e',
            margin: '0 0 44px',
          }}>THE FORGE.</h1>

          <StepBar currentIndex={currentIndex} />

          {/* ── Step 1: Upload ──────────────────────────────────── */}
          {step === 'upload' && (
            <div className="step-enter" style={{ ...panelBase, maxWidth: 480, boxShadow: '8px 8px 0 #e8612e' }}>
              <Burst text="DROP!" color="#7be0c4" size={88} rotation={14} style={{ right: -26, top: -28 }} />

              <div style={{ fontFamily: 'var(--font-bowlby), "Bowlby One SC", sans-serif', fontSize: 60, color: '#e8612e', textShadow: '4px 4px 0 #0d1116', lineHeight: 0.9 }}>01</div>
              <div style={{ fontFamily: 'var(--font-bowlby), "Bowlby One SC", sans-serif', fontSize: 24, marginTop: 10, lineHeight: 1 }}>UPLOAD YOUR RESUME.</div>
              <div style={{ fontFamily: 'var(--font-dm-sans), "DM Sans", system-ui, sans-serif', fontSize: 14, color: '#3a4c60', lineHeight: 1.5, marginTop: 8, marginBottom: 28 }}>
                PDF or plain text. We'll pull the signal out of the noise.
              </div>

              <div style={{ display: 'flex', background: '#0d1116', border: '2px solid #0d1116', padding: 4, gap: 4, marginBottom: 24 }} role="group" aria-label="Input mode">
                {(['pdf', 'text'] as const).map((mode) => (
                  <button
                    key={mode}
                    type="button"
                    onClick={() => { setInputMode(mode); setError(null); }}
                    aria-pressed={inputMode === mode}
                    style={{
                      flex: 1, padding: '9px 0',
                      background: inputMode === mode ? '#e8612e' : 'transparent',
                      color: inputMode === mode ? '#0d1116' : '#6e7d8c',
                      border: 'none', cursor: 'pointer',
                      fontFamily: 'var(--font-bowlby), "Bowlby One SC", sans-serif',
                      fontSize: 14, letterSpacing: '0.06em',
                    }}
                  >
                    {mode === 'pdf' ? 'UPLOAD PDF' : 'PASTE TEXT'}
                  </button>
                ))}
              </div>

              {inputMode === 'pdf' ? (
                <div
                  role="button"
                  tabIndex={0}
                  aria-label="Drop PDF here or click to browse"
                  onClick={() => fileInputRef.current?.click()}
                  onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && fileInputRef.current?.click()}
                  onDragOver={handleDragOver}
                  onDragLeave={handleDragLeave}
                  onDrop={handleDrop}
                  style={{
                    border: `2px dashed ${isDragOver ? '#e8612e' : pdfFile ? '#7be0c4' : '#c4b394'}`,
                    background: isDragOver ? 'rgba(232,97,46,0.06)' : pdfFile ? 'rgba(123,224,196,0.08)' : 'transparent',
                    padding: '32px 24px', textAlign: 'center', cursor: 'pointer',
                    marginBottom: 20,
                  }}
                >
                  <input ref={fileInputRef} type="file" accept=".pdf" className="sr-only"
                    onChange={(e) => { const f = e.target.files?.[0]; if (f) setPdfFile(f); }} />
                  {pdfFile ? (
                    <div>
                      <div style={{ fontFamily: 'var(--font-bowlby), "Bowlby One SC", sans-serif', fontSize: 17, color: '#3a7a5a' }}>
                        ✓ {pdfFile.name}
                      </div>
                      <div style={{ fontFamily: 'var(--font-jetbrains-mono), "JetBrains Mono", monospace', fontSize: 10, letterSpacing: '0.22em', color: '#7a6646', marginTop: 6 }}>CLICK TO CHANGE</div>
                    </div>
                  ) : (
                    <div>
                      <UploadIcon />
                      <div style={{ fontFamily: 'var(--font-bowlby), "Bowlby One SC", sans-serif', fontSize: 18, marginTop: 10, color: '#0d1116' }}>DROP YOUR PDF HERE</div>
                      <div style={{ fontFamily: 'var(--font-jetbrains-mono), "JetBrains Mono", monospace', fontSize: 10, letterSpacing: '0.22em', color: '#7a6646', marginTop: 6 }}>OR CLICK TO BROWSE</div>
                    </div>
                  )}
                </div>
              ) : (
                <textarea
                  className="forge-input"
                  style={{ height: 160, resize: 'none', display: 'block', marginBottom: 20 }}
                  placeholder="Paste your resume here…"
                  value={textContent}
                  onChange={(e) => setTextContent(e.target.value)}
                  aria-label="Resume text"
                />
              )}

              {error && <ErrorBox msg={error} />}

              <button type="button" onClick={handleExtract} disabled={isParsing || !canExtract} style={btnPrimary(isParsing || !canExtract)}>
                {isParsing ? <><Spinner />EXTRACTING…</> : 'EXTRACT CARD DATA →'}
              </button>

              <PanelFooter n="01" />
            </div>
          )}

          {/* ── Step 2: Review ─────────────────────────────────── */}
          {step === 'review' && draft && (
            <div className="step-enter" style={{ ...panelBase, maxWidth: 560, boxShadow: '8px 8px 0 #7be0c4' }}>
              <Burst text="EDIT!" color="#e8612e" textColor="#fef4d8" size={88} rotation={-12} style={{ right: -26, top: -28 }} />

              <div style={{ fontFamily: 'var(--font-bowlby), "Bowlby One SC", sans-serif', fontSize: 60, color: '#e8612e', textShadow: '4px 4px 0 #0d1116', lineHeight: 0.9 }}>02</div>
              <div style={{ fontFamily: 'var(--font-bowlby), "Bowlby One SC", sans-serif', fontSize: 24, marginTop: 10, lineHeight: 1 }}>REVIEW YOUR CARD.</div>
              <div style={{ fontFamily: 'var(--font-dm-sans), "DM Sans", system-ui, sans-serif', fontSize: 14, color: '#3a4c60', lineHeight: 1.5, marginTop: 8, marginBottom: 28 }}>
                Edit any field, upload your artwork, then press.
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, marginBottom: 16 }}>
                <div style={{ gridColumn: 'span 2' }}>
                  <label className="forge-label" htmlFor="f-name">Name</label>
                  <input id="f-name" className="forge-input" value={draft.name}
                    onChange={(e) => handleDraftChange('name', e.target.value)} />
                </div>
                <div style={{ gridColumn: 'span 2' }}>
                  <label className="forge-label" htmlFor="f-title">Job Title (Type)</label>
                  <input id="f-title" className="forge-input" value={draft.jobTitle}
                    onChange={(e) => handleDraftChange('jobTitle', e.target.value)} />
                </div>
                <div>
                  <label className="forge-label" htmlFor="f-years">Years Exp. (Level)</label>
                  <input id="f-years" className="forge-input" type="number" min={0}
                    value={draft.yearsExperience}
                    onChange={(e) => handleDraftChange('yearsExperience', parseInt(e.target.value) || 0)} />
                </div>
                <div>
                  <label className="forge-label" htmlFor="f-seniority">Seniority (Rarity)</label>
                  <select id="f-seniority" className="forge-input" value={draft.seniorityLevel}
                    onChange={(e) => handleDraftChange('seniorityLevel', e.target.value as CardDraft['seniorityLevel'])}>
                    {(['Junior', 'Mid', 'Senior', 'Staff'] as const).map((s) => (
                      <option key={s} value={s}>{s}</option>
                    ))}
                  </select>
                </div>
                <div style={{ gridColumn: 'span 2' }}>
                  <label className="forge-label" htmlFor="f-company">Company (Illustrator)</label>
                  <input id="f-company" className="forge-input" value={draft.currentCompany}
                    onChange={(e) => handleDraftChange('currentCompany', e.target.value)} />
                </div>
                {draft.skills.map((skill, i) => (
                  <div key={i}>
                    <label className="forge-label" htmlFor={`f-move-${i}`}>Move {i + 1}</label>
                    <input id={`f-move-${i}`} className="forge-input" value={skill}
                      onChange={(e) => handleSkillChange(i, e.target.value)} />
                  </div>
                ))}
                <div style={{ gridColumn: 'span 2' }}>
                  <label className="forge-label" htmlFor="f-bio">Bio (Flavour text)</label>
                  <textarea id="f-bio" className="forge-input" style={{ height: 64, resize: 'none', display: 'block' }} value={draft.bio}
                    onChange={(e) => handleDraftChange('bio', e.target.value)} />
                </div>
              </div>

              {/* AI Image Prompt */}
              <div style={{ background: '#0d1116', color: '#fef4d8', border: '2px solid #2a3340', padding: '16px 18px', marginBottom: 16 }}>
                <div style={{ fontFamily: 'var(--font-jetbrains-mono), "JetBrains Mono", monospace', fontSize: 10, letterSpacing: '0.32em', color: '#7be0c4', marginBottom: 8 }}>
                  AI IMAGE PROMPT
                </div>
                <p style={{ fontFamily: 'var(--font-dm-sans), "DM Sans", system-ui, sans-serif', fontSize: 13, color: '#cdd5e2', lineHeight: 1.5, margin: '0 0 12px' }}>
                  {generateImagePrompt(draft.jobTitle)}
                </p>
                <button type="button" onClick={handleCopyPrompt} style={{
                  background: 'none', border: 'none', cursor: 'pointer', padding: 0,
                  fontFamily: 'var(--font-bowlby), "Bowlby One SC", sans-serif',
                  fontSize: 13, color: '#e8612e', letterSpacing: '0.04em',
                }}>
                  {promptCopied ? '✓ COPIED' : 'COPY PROMPT →'}
                </button>
                <div style={{ fontFamily: 'var(--font-jetbrains-mono), "JetBrains Mono", monospace', fontSize: 9, letterSpacing: '0.12em', color: '#6e7d8c', marginTop: 6 }}>
                  USE IN MIDJOURNEY, CHATGPT, OR ANY IMAGE TOOL.
                </div>
              </div>

              {/* Artwork upload */}
              <div
                role="button"
                tabIndex={0}
                aria-label="Upload card artwork"
                onClick={() => artworkInputRef.current?.click()}
                onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && artworkInputRef.current?.click()}
                style={{
                  border: `2px dashed ${artwork ? '#7be0c4' : '#c4b394'}`,
                  background: artwork ? 'rgba(123,224,196,0.08)' : 'transparent',
                  padding: '24px 20px', textAlign: 'center', cursor: 'pointer',
                  marginBottom: 16,
                }}
              >
                <input ref={artworkInputRef} type="file" accept="image/*" className="sr-only"
                  onChange={(e) => { const f = e.target.files?.[0]; if (f) handleArtworkUpload(f); }} />
                {artwork ? (
                  <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
                    <img src={artwork} alt="Card artwork preview" style={{ width: 56, height: 56, objectFit: 'cover', border: '2px solid #c4b394', flexShrink: 0 }} />
                    <div style={{ textAlign: 'left' }}>
                      <div style={{ fontFamily: 'var(--font-bowlby), "Bowlby One SC", sans-serif', fontSize: 17, color: '#3a7a5a' }}>ARTWORK UPLOADED</div>
                      <div style={{ fontFamily: 'var(--font-jetbrains-mono), "JetBrains Mono", monospace', fontSize: 10, letterSpacing: '0.22em', color: '#7a6646', marginTop: 4 }}>CLICK TO CHANGE</div>
                    </div>
                  </div>
                ) : (
                  <div>
                    <ImageIcon />
                    <div style={{ fontFamily: 'var(--font-bowlby), "Bowlby One SC", sans-serif', fontSize: 18, marginTop: 10, color: '#0d1116' }}>UPLOAD YOUR ARTWORK</div>
                    <div style={{ fontFamily: 'var(--font-jetbrains-mono), "JetBrains Mono", monospace', fontSize: 10, letterSpacing: '0.22em', color: '#7a6646', marginTop: 6 }}>PNG, JPG, WEBP SUPPORTED</div>
                  </div>
                )}
              </div>

              {error && <ErrorBox msg={error} />}

              <div style={{ display: 'flex', gap: 12 }}>
                <button type="button" onClick={() => { setStep('upload'); setError(null); }} style={btnBack}>← BACK</button>
                <button
                  type="button"
                  onClick={handleBuildCard}
                  disabled={!artwork}
                  style={{ ...btnPrimary(!artwork), flex: 2, width: 'auto' }}
                >
                  PRESS THE CARD →
                </button>
              </div>

              <PanelFooter n="02" />
            </div>
          )}

          {/* ── Step 3: Share ───────────────────────────────────── */}
          {step === 'share' && cardData && (
            <div className="step-enter" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 28, maxWidth: 400, margin: '0 auto', width: '100%' }}>
              <CardAnimator data={cardData} />

              <div style={{ ...panelBase, maxWidth: 400, boxShadow: '8px 8px 0 #e8612e' }}>
                <Burst text="MINT!" color="#e8612e" textColor="#fef4d8" size={88} rotation={12} style={{ right: -24, top: -28 }} />

                <div style={{ fontFamily: 'var(--font-bowlby), "Bowlby One SC", sans-serif', fontSize: 60, color: '#e8612e', textShadow: '4px 4px 0 #0d1116', lineHeight: 0.9 }}>03</div>
                <div style={{ fontFamily: 'var(--font-bowlby), "Bowlby One SC", sans-serif', fontSize: 24, marginTop: 10, lineHeight: 1 }}>YOUR CARD IS LIVE.</div>
                <div style={{ fontFamily: 'var(--font-dm-sans), "DM Sans", system-ui, sans-serif', fontSize: 14, color: '#3a4c60', lineHeight: 1.5, marginTop: 8, marginBottom: 20 }}>
                  Share the link. No account needed.
                </div>

                <div style={{ display: 'flex', gap: 8, marginBottom: 16 }}>
                  <input
                    readOnly
                    value={shareUrl}
                    onFocus={(e) => e.target.select()}
                    aria-label="Shareable card URL"
                    style={{
                      flex: 1, minWidth: 0,
                      background: '#fff', border: '2px solid #c4b394',
                      padding: '10px 12px',
                      fontFamily: 'var(--font-jetbrains-mono), "JetBrains Mono", monospace',
                      fontSize: 11, color: '#0d1116', outline: 'none',
                      overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap',
                    }}
                  />
                  <button type="button" onClick={handleCopy} style={{
                    background: copied ? '#7be0c4' : '#e8612e',
                    color: '#0d1116',
                    border: '3px solid #0d1116',
                    boxShadow: '3px 3px 0 #0d1116',
                    padding: '10px 18px',
                    fontFamily: 'var(--font-bowlby), "Bowlby One SC", sans-serif',
                    fontSize: 14, flexShrink: 0, cursor: 'pointer',
                  }}>
                    {copied ? '✓' : 'COPY'}
                  </button>
                </div>

                <button type="button" onClick={handleReset} style={{
                  width: '100%', padding: '8px 0',
                  background: 'none', border: 'none', cursor: 'pointer',
                  fontFamily: 'var(--font-jetbrains-mono), "JetBrains Mono", monospace',
                  fontSize: 10, letterSpacing: '0.22em', color: '#7a6646',
                }}>
                  MAKE ANOTHER CARD →
                </button>

                <PanelFooter n="03" />
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
