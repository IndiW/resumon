export interface TypeTheme {
  color: string;
  textOnColor: string;
  cardBgFrom: string;
  cardBgTo: string;
}

const THEMES: Record<string, TypeTheme> = {
  electric: { color: '#F7D02C', textOnColor: '#4A3700', cardBgFrom: '#FFFDE6', cardBgTo: '#FFF59D' },
  psychic:  { color: '#F95587', textOnColor: '#FFFFFF', cardBgFrom: '#FFF0F5', cardBgTo: '#FFCCE0' },
  water:    { color: '#6390F0', textOnColor: '#FFFFFF', cardBgFrom: '#EEF2FF', cardBgTo: '#C7D2FE' },
  dragon:   { color: '#6F35FC', textOnColor: '#FFFFFF', cardBgFrom: '#F5F3FF', cardBgTo: '#DDD6FE' },
  fairy:    { color: '#D685AD', textOnColor: '#FFFFFF', cardBgFrom: '#FDF2F8', cardBgTo: '#FBCFE8' },
  fire:     { color: '#EE8130', textOnColor: '#FFFFFF', cardBgFrom: '#FFF7ED', cardBgTo: '#FED7AA' },
  ghost:    { color: '#735797', textOnColor: '#FFFFFF', cardBgFrom: '#F5F3FF', cardBgTo: '#E9D5FF' },
  grass:    { color: '#7AC74C', textOnColor: '#FFFFFF', cardBgFrom: '#F0FDF4', cardBgTo: '#BBF7D0' },
  steel:    { color: '#B7B7CE', textOnColor: '#FFFFFF', cardBgFrom: '#F8FAFC', cardBgTo: '#E2E8F0' },
  ground:   { color: '#C9A743', textOnColor: '#FFFFFF', cardBgFrom: '#FEFCE8', cardBgTo: '#FEF08A' },
  dark:     { color: '#705746', textOnColor: '#FFFFFF', cardBgFrom: '#F5F0ED', cardBgTo: '#E7D5CB' },
  normal:   { color: '#A8A878', textOnColor: '#FFFFFF', cardBgFrom: '#FAFAF5', cardBgTo: '#E8E8D6' },
};

const KEYWORD_MAP: { keywords: string[]; key: keyof typeof THEMES }[] = [
  { keywords: ['engineer', 'developer', 'software', 'programmer', 'frontend', 'backend', 'fullstack', 'full-stack', 'architect', 'cto', 'tech lead'], key: 'electric' },
  { keywords: ['design', 'designer', 'ux', 'ui', 'creative', 'visual', 'art director', 'illustrat'], key: 'psychic' },
  { keywords: ['data', 'analyst', 'analytics', 'scientist', 'machine learning', 'ml engineer', 'ai engineer', 'research'], key: 'water' },
  { keywords: ['product manager', 'product lead', 'vp of', 'vice president', 'ceo', 'coo', 'chief', 'founder', 'head of', 'director'], key: 'dragon' },
  { keywords: ['marketing', 'content', 'social media', 'seo', 'growth', 'communications', 'brand manager'], key: 'fairy' },
  { keywords: ['sales', 'account executive', 'business development', 'revenue', 'bdr', 'sdr'], key: 'fire' },
  { keywords: ['security', 'cybersecurity', 'infosec', 'penetration'], key: 'ghost' },
  { keywords: ['hr', 'human resources', 'recruiter', 'talent', 'people ops', 'culture'], key: 'grass' },
  { keywords: ['finance', 'financial', 'accounting', 'accountant', 'cfo', 'controller', 'tax'], key: 'steel' },
  { keywords: ['devops', 'operations', 'infrastructure', 'cloud', 'sre', 'platform engineer', 'reliability'], key: 'ground' },
  { keywords: ['legal', 'lawyer', 'attorney', 'counsel', 'compliance', 'paralegal'], key: 'dark' },
];

export function getTypeTheme(jobTitle: string): TypeTheme {
  const lower = jobTitle.toLowerCase();
  for (const { keywords, key } of KEYWORD_MAP) {
    if (keywords.some((kw) => lower.includes(kw))) {
      return THEMES[key];
    }
  }
  return THEMES.normal;
}

export const RARITY: Record<string, string> = {
  Junior: '●',
  Mid: '◆',
  Senior: '★',
  Staff: '✦✦',
};
