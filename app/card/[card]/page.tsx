import { decodeCard } from '@/lib/url-codec';
import CardAnimator from '@/components/card-animator';
import Link from 'next/link';

interface CardPageProps {
  params: Promise<{ card: string }>;
}

export default async function CardPage({ params }: CardPageProps) {
  const { card: encoded } = await params;
  const data = decodeCard(encoded);

  if (!data) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center gap-4 bg-gray-50">
        <p className="text-2xl font-black text-gray-400">Card not found</p>
        <p className="text-sm text-gray-400">This link may be broken or corrupted.</p>
        <Link href="/" className="text-red-500 font-bold hover:underline text-sm">Create your own →</Link>
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-red-50 via-yellow-50 to-purple-50 flex flex-col items-center justify-center gap-8 px-4 py-12">
      <div className="text-center">
        <h1 className="text-3xl font-black text-gray-900 mb-1">
          <span className="text-red-500">Re</span>sumon
        </h1>
        <p className="text-sm text-gray-400">{data.name}&apos;s trading card</p>
      </div>

      <CardAnimator data={data} />

      <Link
        href="/"
        className="text-sm font-bold text-red-500 hover:text-red-700 transition-colors"
      >
        Create your own card →
      </Link>
    </main>
  );
}
