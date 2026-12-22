import type { Metadata } from 'next';
import Link from 'next/link';
import { getPublicModels } from '@/lib/public-content';
import BookingSelection from '@/components/public/BookingSelection';

export const dynamic = 'force-dynamic';
export const metadata: Metadata = { title: 'Booker un talent' };

export default async function Page({ searchParams }: { searchParams: Promise<{ talent?: string }> }) {
  const [models, params] = await Promise.all([getPublicModels(), searchParams]);
  return (
    <main className="mx-auto max-w-[1440px] px-6 py-12 sm:px-8 lg:px-12 lg:py-16">
      <Link href="/mannequins" className="text-xs font-semibold text-pm-wine">← Retour au catalogue des talents</Link>
      <p className="mt-8 text-xs font-bold uppercase tracking-widest text-pm-gold-deep">Booking professionnel · Maison PMM</p>
      <h1 className="mt-3 max-w-3xl font-playfair text-4xl font-semibold text-pm-wine sm:text-6xl">Booker un talent Maison PMM</h1>
      <p className="mt-4 max-w-2xl text-sm leading-7 text-pm-ink/70">Sélectionnez le profil souhaité, puis précisez votre projet. L’équipe vous confirmera les disponibilités et les conditions de collaboration.</p>
      <BookingSelection models={models.map(model=>({ id:model.id, name:model.name, imageUrl:model.imageUrl, height:model.height, location:model.location }))} initialId={params.talent} />
    </main>
  );
}
