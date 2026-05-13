import CardAnimator from '@/components/card-animator';
import Link from 'next/link';
import { CardData } from '@/lib/types';

const DEMO_CARD: CardData = {
  name: 'Alex Rivera',
  jobTitle: 'Full Stack Engineer',
  yearsExperience: 7,
  skills: ['TypeScript', 'React', 'Node.js', 'PostgreSQL'],
  currentCompany: 'Anthropic',
  seniorityLevel: 'Senior',
  bio: 'Builds reliable systems at scale. Obsessed with developer experience and clean abstractions. Previously led platform at two YC startups.',
  hp: 340,
  artworkDataUrl: '/Gemini_Generated_Image_bezesubezesubeze.png',
};

export default function DemoPage() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-red-50 via-yellow-50 to-purple-50 flex flex-col items-center justify-center gap-8 px-4 py-12">
      <div className="text-center">
        <h1 className="text-3xl font-black text-gray-900 mb-1">
          <span className="text-red-500">Re</span>sumon
        </h1>
        <p className="text-sm text-gray-400">Demo card — hover to see the holo effect, click to flip</p>
      </div>

      <CardAnimator data={DEMO_CARD} />

      <Link href="/" className="text-sm font-bold text-red-500 hover:text-red-700 transition-colors">
        Create your own card →
      </Link>
    </main>
  );
}
