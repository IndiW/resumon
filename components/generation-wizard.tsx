'use client';

import { useState, useTransition, useRef } from 'react';
import { parseResume } from '@/lib/resume-parser';
import { encodeCard } from '@/lib/url-codec';
import { generateImagePrompt } from '@/lib/image-prompt';
import { generateHp } from '@/lib/hp';
import { CardDraft, CardData } from '@/lib/types';
import CardAnimator from './card-animator';

type Step = 'upload' | 'review' | 'share';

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
        canvas.width = width;
        canvas.height = height;
        canvas.getContext('2d')!.drawImage(img, 0, 0, width, height);
        resolve(canvas.toDataURL('image/jpeg', 0.72));
      };
    };
    reader.readAsDataURL(file);
  });
}

export default function GenerationWizard() {
  const [step, setStep] = useState<Step>('upload');
  const [inputMode, setInputMode] = useState<'pdf' | 'text'>('pdf');
  const [textContent, setTextContent] = useState('');
  const [pdfFile, setPdfFile] = useState<File | null>(null);
  const [draft, setDraft] = useState<CardDraft | null>(null);
  const [artwork, setArtwork] = useState<string | null>(null);
  const [cardData, setCardData] = useState<CardData | null>(null);
  const [shareUrl, setShareUrl] = useState<string>('');
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isParsing, startParsing] = useTransition();
  const artworkInputRef = useRef<HTMLInputElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [promptCopied, setPromptCopied] = useState(false);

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
      if (!result.success) {
        setError(result.error);
        return;
      }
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
    if (!draft || !artwork) { setError('Please upload artwork before continuing.'); return; }
    setError(null);
    const data: CardData = { ...draft, hp: generateHp(draft.name), artworkDataUrl: artwork };
    setCardData(data);
    const encoded = encodeCard(data);
    const url = `${window.location.origin}/card/${encoded}`;
    setShareUrl(url);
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
    setStep('upload');
    setDraft(null);
    setArtwork(null);
    setCardData(null);
    setShareUrl('');
    setError(null);
    setTextContent('');
    setPdfFile(null);
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-red-50 via-yellow-50 to-purple-50 flex flex-col items-center justify-center px-4 py-12">

      {/* Header */}
      <div className="text-center mb-10">
        <h1 className="text-5xl font-black tracking-tight text-gray-900 mb-2">
          <span className="text-red-500">Re</span>sumon
        </h1>
        <p className="text-gray-500 text-sm">Turn your resume into a Pokémon trading card</p>
      </div>

      {/* Step indicator */}
      <div className="flex items-center gap-2 mb-8">
        {(['upload', 'review', 'share'] as Step[]).map((s, i) => (
          <div key={s} className="flex items-center gap-2">
            <div className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-black transition-colors ${
              step === s ? 'bg-red-500 text-white' :
              (['upload', 'review', 'share'] as Step[]).indexOf(step) > i ? 'bg-green-500 text-white' : 'bg-gray-200 text-gray-500'
            }`}>
              {(['upload', 'review', 'share'] as Step[]).indexOf(step) > i ? '✓' : i + 1}
            </div>
            <span className={`text-xs font-semibold capitalize ${step === s ? 'text-gray-900' : 'text-gray-400'}`}>{s}</span>
            {i < 2 && <div className="w-8 h-px bg-gray-300" />}
          </div>
        ))}
      </div>

      {/* ── Step 1: Upload ─────────────────────────────── */}
      {step === 'upload' && (
        <div className="bg-white rounded-3xl shadow-xl p-8 w-full max-w-md">
          <h2 className="text-lg font-black text-gray-900 mb-1">Upload your resume</h2>
          <p className="text-xs text-gray-400 mb-6">We'll extract the key details and build your card.</p>

          {/* Toggle */}
          <div className="flex bg-gray-100 rounded-xl p-1 mb-6">
            {(['pdf', 'text'] as const).map((mode) => (
              <button
                key={mode}
                onClick={() => setInputMode(mode)}
                className={`flex-1 py-1.5 rounded-lg text-sm font-semibold transition-all ${
                  inputMode === mode ? 'bg-white shadow text-gray-900' : 'text-gray-400'
                }`}
              >
                {mode === 'pdf' ? '📄 Upload PDF' : '✏️ Paste Text'}
              </button>
            ))}
          </div>

          {inputMode === 'pdf' ? (
            <div
              onClick={() => fileInputRef.current?.click()}
              className={`border-2 border-dashed rounded-2xl p-8 text-center cursor-pointer transition-colors ${
                pdfFile ? 'border-green-400 bg-green-50' : 'border-gray-200 hover:border-red-300 hover:bg-red-50/30'
              }`}
            >
              <input
                ref={fileInputRef}
                type="file"
                accept=".pdf"
                className="hidden"
                onChange={(e) => {
                  const f = e.target.files?.[0];
                  if (f) setPdfFile(f);
                }}
              />
              {pdfFile ? (
                <div>
                  <div className="text-3xl mb-2">✅</div>
                  <p className="font-semibold text-green-700 text-sm truncate">{pdfFile.name}</p>
                  <p className="text-xs text-gray-400 mt-1">Click to change</p>
                </div>
              ) : (
                <div>
                  <div className="text-4xl mb-3">📄</div>
                  <p className="font-semibold text-gray-600 text-sm">Drop your PDF here</p>
                  <p className="text-xs text-gray-400 mt-1">or click to browse</p>
                </div>
              )}
            </div>
          ) : (
            <textarea
              className="w-full h-48 border-2 border-gray-200 rounded-2xl p-4 text-sm text-gray-700 resize-none focus:outline-none focus:border-red-300 placeholder-gray-300"
              placeholder="Paste your resume here..."
              value={textContent}
              onChange={(e) => setTextContent(e.target.value)}
            />
          )}

          {error && <p className="text-red-500 text-xs mt-3">{error}</p>}

          <button
            onClick={handleExtract}
            disabled={isParsing}
            className="mt-6 w-full bg-red-500 hover:bg-red-600 disabled:bg-gray-200 disabled:text-gray-400 text-white font-black py-3 rounded-xl transition-colors text-sm"
          >
            {isParsing ? 'Extracting with Claude...' : 'Extract Card Data →'}
          </button>
        </div>
      )}

      {/* ── Step 2: Review ─────────────────────────────── */}
      {step === 'review' && draft && (
        <div className="bg-white rounded-3xl shadow-xl p-8 w-full max-w-lg">
          <h2 className="text-lg font-black text-gray-900 mb-1">Review your card</h2>
          <p className="text-xs text-gray-400 mb-6">Edit any field, generate your artwork, then continue.</p>

          <div className="grid grid-cols-2 gap-3 mb-4">
            <div className="col-span-2">
              <label className="text-[10px] font-black uppercase tracking-wider text-gray-400">Name</label>
              <input className={fieldCls} value={draft.name} onChange={(e) => handleDraftChange('name', e.target.value)} />
            </div>
            <div className="col-span-2">
              <label className="text-[10px] font-black uppercase tracking-wider text-gray-400">Job Title (Type)</label>
              <input className={fieldCls} value={draft.jobTitle} onChange={(e) => handleDraftChange('jobTitle', e.target.value)} />
            </div>
            <div>
              <label className="text-[10px] font-black uppercase tracking-wider text-gray-400">Years Exp. (Level)</label>
              <input className={fieldCls} type="number" min={0} value={draft.yearsExperience}
                onChange={(e) => handleDraftChange('yearsExperience', parseInt(e.target.value) || 0)} />
            </div>
            <div>
              <label className="text-[10px] font-black uppercase tracking-wider text-gray-400">Seniority (Rarity)</label>
              <select className={fieldCls} value={draft.seniorityLevel}
                onChange={(e) => handleDraftChange('seniorityLevel', e.target.value as CardDraft['seniorityLevel'])}>
                {(['Junior', 'Mid', 'Senior', 'Staff'] as const).map((s) => (
                  <option key={s} value={s}>{s}</option>
                ))}
              </select>
            </div>
            <div className="col-span-2">
              <label className="text-[10px] font-black uppercase tracking-wider text-gray-400">Company (Illustrator)</label>
              <input className={fieldCls} value={draft.currentCompany} onChange={(e) => handleDraftChange('currentCompany', e.target.value)} />
            </div>
            {draft.skills.map((skill, i) => (
              <div key={i} className={i < 2 ? '' : ''}>
                <label className="text-[10px] font-black uppercase tracking-wider text-gray-400">Move {i + 1}</label>
                <input className={fieldCls} value={skill} onChange={(e) => handleSkillChange(i, e.target.value)} />
              </div>
            ))}
            <div className="col-span-2">
              <label className="text-[10px] font-black uppercase tracking-wider text-gray-400">Bio (Flavour text)</label>
              <textarea className={`${fieldCls} resize-none h-16`} value={draft.bio}
                onChange={(e) => handleDraftChange('bio', e.target.value)} />
            </div>
          </div>

          {/* AI Prompt section */}
          <div className="bg-purple-50 rounded-2xl p-4 mb-4">
            <p className="text-[10px] font-black uppercase tracking-wider text-purple-400 mb-1">AI Image Prompt</p>
            <p className="text-xs text-gray-700 leading-relaxed mb-3">{generateImagePrompt(draft.jobTitle)}</p>
            <button
              onClick={handleCopyPrompt}
              className="text-xs font-bold text-purple-600 hover:text-purple-800 transition-colors"
            >
              {promptCopied ? '✓ Copied!' : 'Copy prompt'}
            </button>
            <p className="text-[10px] text-gray-400 mt-1">
              Use this in Midjourney, ChatGPT, or any AI image tool, then upload the result below.
            </p>
          </div>

          {/* Artwork upload */}
          <div
            onClick={() => artworkInputRef.current?.click()}
            className={`border-2 border-dashed rounded-2xl p-5 text-center cursor-pointer transition-colors mb-4 ${
              artwork ? 'border-green-400 bg-green-50' : 'border-gray-200 hover:border-purple-300 hover:bg-purple-50/30'
            }`}
          >
            <input
              ref={artworkInputRef}
              type="file"
              accept="image/*"
              className="hidden"
              onChange={(e) => { const f = e.target.files?.[0]; if (f) handleArtworkUpload(f); }}
            />
            {artwork ? (
              <div className="flex items-center gap-3">
                <img src={artwork} alt="Artwork preview" className="w-16 h-16 object-cover rounded-xl" />
                <div className="text-left">
                  <p className="font-semibold text-green-700 text-sm">Artwork uploaded!</p>
                  <p className="text-xs text-gray-400">Click to change</p>
                </div>
              </div>
            ) : (
              <div>
                <div className="text-3xl mb-2">🖼️</div>
                <p className="font-semibold text-gray-600 text-sm">Upload your generated artwork</p>
                <p className="text-xs text-gray-400 mt-1">PNG, JPG, WEBP supported</p>
              </div>
            )}
          </div>

          {error && <p className="text-red-500 text-xs mb-3">{error}</p>}

          <div className="flex gap-3">
            <button onClick={() => setStep('upload')}
              className="flex-1 border-2 border-gray-200 hover:border-gray-300 text-gray-600 font-bold py-3 rounded-xl transition-colors text-sm">
              ← Back
            </button>
            <button onClick={handleBuildCard}
              className="flex-[2] bg-red-500 hover:bg-red-600 text-white font-black py-3 rounded-xl transition-colors text-sm">
              Preview My Card →
            </button>
          </div>
        </div>
      )}

      {/* ── Step 3: Share ──────────────────────────────── */}
      {step === 'share' && cardData && (
        <div className="flex flex-col items-center gap-8">
          <CardAnimator data={cardData} />

          <div className="bg-white rounded-3xl shadow-xl p-6 w-full max-w-sm">
            <h2 className="text-base font-black text-gray-900 mb-1 text-center">Your card is ready!</h2>
            <p className="text-xs text-gray-400 text-center mb-4">Share this link with anyone</p>

            <div className="flex gap-2 mb-3">
              <input
                readOnly
                value={shareUrl}
                className="flex-1 text-xs border-2 border-gray-100 rounded-xl px-3 py-2 text-gray-600 bg-gray-50 truncate"
              />
              <button
                onClick={handleCopy}
                className="px-4 py-2 bg-red-500 hover:bg-red-600 text-white font-black rounded-xl text-xs transition-colors flex-shrink-0"
              >
                {copied ? '✓' : 'Copy'}
              </button>
            </div>

            <button
              onClick={handleReset}
              className="w-full text-sm text-gray-400 hover:text-gray-600 font-semibold py-2 transition-colors"
            >
              Generate another card
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

const fieldCls = 'w-full mt-0.5 border-2 border-gray-100 rounded-xl px-3 py-1.5 text-sm text-gray-800 focus:outline-none focus:border-red-300 bg-gray-50';
