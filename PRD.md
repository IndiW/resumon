# Resumon — PRD

## Problem Statement

Job seekers want to stand out in a crowded market, but resumes are boring and forgettable. There's no fun, shareable way to present professional credentials that sparks conversation or gets passed around socially. Recruiters see hundreds of identical PDFs — there's no equivalent of a memorable "wow" moment in the job search process.

## Solution

Resumon turns a resume into an animated Pokémon-style trading card. Users upload their resume (PDF or paste text), and the app extracts their key professional details — name, job title, years of experience, top skills, current company, and seniority — and maps them onto a Pokémon card format. The user is given an AI image prompt to generate their card's artwork using any tool they choose, uploads the result, and receives a fully animated holographic card at a unique shareable URL. No account required. No data stored.

The card is the conversation starter. The resume is still the resume.

## User Stories

1. As a job seeker, I want to upload my resume as a PDF so that I don't have to manually enter my details.
2. As a job seeker, I want to paste my resume as plain text so that I can use the app without uploading a file.
3. As a job seeker, I want the app to automatically extract my name from my resume so that my card is personalised.
4. As a job seeker, I want my job title to appear as my Pokémon type so that my card reflects my professional identity.
5. As a job seeker, I want my years of experience to appear as my card's level so that seniority is visible at a glance.
6. As a job seeker, I want my top 4 skills to appear as my Pokémon moves so that my strongest abilities are highlighted.
7. As a job seeker, I want my current or most recent company to appear in the illustrator credit so that my background is clear.
8. As a job seeker, I want my seniority level (Junior/Mid/Senior/Staff) to appear as the card's rarity symbol so that experience tier is communicated visually.
9. As a job seeker, I want an AI-generated one-line bio in the card's flavour text so that the card has personality.
10. As a job seeker, I want to receive a ready-made AI image prompt based on my job title so that I can generate my card's artwork in any AI tool I choose.
11. As a job seeker, I want to upload my own generated artwork so that my card has a unique illustration.
12. As a job seeker, I want to see a preview of my card before it is finalised so that I can confirm the details are correct.
13. As a job seeker, I want to edit individual card fields before generating my shareable URL so that I can fix any extraction errors.
14. As a job seeker, I want my card to have a dramatic flip reveal animation so that viewing my card feels exciting.
15. As a job seeker, I want my card to have an idle holographic shimmer effect that responds to cursor movement so that it looks and feels like a real holo card.
16. As a job seeker, I want the card's stats and moves to animate in sequentially after the reveal so that the card feels alive.
17. As a job seeker, I want a unique shareable URL for my card so that I can send it to anyone without them needing an account.
18. As a job seeker, I want my card data encoded in the URL so that the card loads instantly without a server round-trip.
19. As a job seeker, I want to share my card URL on LinkedIn and social media so that it reaches recruiters and my network.
20. As a recruiter, I want to open a Resumon URL and see the animated card immediately so that I get the full experience without friction.
21. As a recruiter, I want to see the candidate's name, title, skills, and company at a glance on the card so that I can quickly assess fit.
22. As a user, I want the app to work without creating an account so that there is zero friction to generating my card.
23. As a user, I want the entire experience to work anonymously so that I don't have to share personal data beyond my resume.
24. As a user, I want the card to look like an authentic Pokémon card so that the novelty lands immediately.
25. As a user, I want the HP value to be an arbitrary fun number so that the card feels playful rather than clinical.
26. As a mobile user, I want the card and the generation flow to work on my phone so that I can create and share my card anywhere.

## Implementation Decisions

### Modules

**1. Resume Parser (Server Action)**
Accepts raw text or a PDF buffer. Extracts structured card data using the Claude API (claude-sonnet-4-5) with a strict JSON schema output. The schema maps to: `name`, `jobTitle`, `yearsExperience`, `skills` (max 4), `currentCompany`, `seniorityLevel`, `bio` (one sentence, AI-generated). PDF-to-text extraction happens server-side before the Claude call. This module has a clean interface: `in: string | Buffer → out: CardData`.

**2. URL Encoder/Decoder**
Serialises and deserialises `CardData` + `artworkDataUrl` into a URL-safe string. Uses compression (e.g. LZ-string or pako) + base64url encoding so the full card state lives in the URL. The shareable URL is `/{encoded-slug}`. This module is pure and stateless: `encode(CardData) → string`, `decode(string) → CardData`.

**3. Card Renderer**
A React component that accepts `CardData` and an artwork image URL and renders the full Pokémon-style card UI. Handles the visual mapping: job title → type badge colour, seniority → rarity pip count, skills → move slots. This component is the single source of truth for card appearance.

**4. Card Animator**
Orchestrates the three-phase animation sequence on top of the Card Renderer:
- Phase 1: flip reveal (card starts face-down, flips to face-up)
- Phase 2: idle holo shimmer (CSS `perspective` + `rotateX/Y` driven by `mousemove` / device gyroscope)
- Phase 3: stats/moves animate in sequentially (staggered CSS transitions)

Implemented with CSS custom properties and minimal JS for the cursor tracking. No animation library dependency.

**5. Image Prompt Generator**
A pure function that takes `jobTitle` and returns a pre-written, copy-pasteable prompt string for AI image generation tools. Example output: *"A Pokémon-style trading card character illustration of a Senior Software Engineer, digital art, clean white background, vibrant colours, full body, game art style"*

**6. Generation Flow (Multi-step UI)**
Three-step wizard:
1. Upload PDF or paste text → triggers Resume Parser
2. Review/edit extracted card fields + copy AI image prompt → user uploads artwork
3. Preview animated card → copy shareable URL

State is held in-memory (React state) until the URL is generated.

### Data Flow

```
Resume (PDF/text)
  → [Server Action: Resume Parser]
  → CardData (structured JSON)
  → [Client: Generation Flow wizard]
  → CardData + artwork (data URL)
  → [URL Encoder]
  → Shareable URL (/[encoded])
  → [URL Decoder on card route]
  → Card Renderer + Card Animator
```

### Card Data Schema

```ts
type SeniorityLevel = 'Junior' | 'Mid' | 'Senior' | 'Staff';

interface CardData {
  name: string;
  jobTitle: string;
  yearsExperience: number;
  skills: [string, string, string, string];
  currentCompany: string;
  seniorityLevel: SeniorityLevel;
  bio: string;
  hp: number; // arbitrary, generated once
  artworkDataUrl: string;
}
```

### Tech Stack

- **Framework**: Next.js 15 (App Router)
- **Styling**: Tailwind CSS
- **Language**: TypeScript
- **AI Extraction**: Claude API via Vercel AI SDK (`claude-sonnet-4-5`, structured output)
- **PDF parsing**: `pdf-parse` (server-side)
- **URL encoding**: `lz-string` for compression
- **Deployment**: Vercel (free tier)
- **No database, no auth, no third-party image generation API**

### Routes

- `/` — landing + generation flow
- `/[card]` — shareable card view (decodes URL param, renders animated card)

## Testing Decisions

Good tests in this project test external behaviour through the module's public interface — not implementation details like which Claude model was called or how LZ-string compresses internally.

**What makes a good test here:**
- Feed realistic resume text in, assert the correct `CardData` shape comes out (Resume Parser)
- Encode a `CardData` object, decode it, assert round-trip equality (URL Encoder/Decoder)
- Render the Card Renderer with fixture data, assert the correct text and type badge appear (visual regression or snapshot)
- Test the Image Prompt Generator with various job titles, assert the output contains the title

**Modules to test:**

| Module | Test type | Priority |
|---|---|---|
| URL Encoder/Decoder | Unit — round-trip encode/decode | High |
| Resume Parser | Integration — real Claude call with fixture resumes | High |
| Image Prompt Generator | Unit — output contains job title | Medium |
| Card Renderer | Snapshot/visual regression | Medium |
| Card Animator | Manual/E2E only — CSS animation behaviour | Low |

## Out of Scope

- User accounts or authentication
- Database or server-side card persistence
- DOCX resume format support
- Automatic AI image generation (user generates their own artwork externally)
- Card download as PNG or video
- Multiple card styles (only Pokémon style in v1)
- Card editing after the shareable URL is generated
- Analytics or usage tracking
- Paid features or monetisation
- Social feed or card discovery
- Mobile app (web only, mobile-responsive)

## Further Notes

- The URL will be long due to the encoded artwork data URL. Consider showing a "copy link" button prominently and testing URL length limits across platforms (Twitter truncates, most others are fine).
- The holo shimmer effect should degrade gracefully on devices without pointer events — fall back to a gentle CSS animation loop.
- The Pokémon-style card is a homage/parody — avoid using any actual Pokémon IP (names, sprites, exact card layout trademarks). The aesthetic is Pokémon-inspired, not a direct copy.
- Claude extraction prompt should instruct the model to infer seniority from job titles and years of experience if not explicitly stated, and to cap skills at 4 even if more are listed.
- `hp` should be generated as a fun multiple of 10 between 60–200, seeded from the user's name so it's deterministic per card.
