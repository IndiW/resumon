export type SeniorityLevel = 'Junior' | 'Mid' | 'Senior' | 'Staff';

export interface CardData {
  name: string;
  jobTitle: string;
  yearsExperience: number;
  skills: [string, string, string, string];
  currentCompany: string;
  seniorityLevel: SeniorityLevel;
  bio: string;
  hp: number;
  artworkDataUrl: string;
}

export type CardDraft = Omit<CardData, 'hp' | 'artworkDataUrl'>;
