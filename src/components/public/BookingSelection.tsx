'use client';
import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import BookingForm from '@/components/BookingForm';

type Talent = { id: string; name: string; imageUrl?: string; height?: string; location?: string };
export default function BookingSelection({ models, initialId }: { models: Talent[]; initialId?: string }) {
  const [selectedId,setSelectedId] = useState(initialId && models.some(m => m.id === initialId) ? initialId : '');
  const chosen = models.find(model => model.id === selectedId);
  return (
    <div className="mt-8 grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_360px]">
      <section className="rounded-lg border border-pm-ink/15 bg-white p-5 sm:p-8">
        <p className="text-xs font-bold uppercase tracking-widest text-pm-gold-deep">01 · Votre projet</p>
        <h2 className="mt-2 font-playfair text-3xl font-semibold text-pm-wine">Informations de booking</h2>
        <div className="mt-6"><BookingForm prefilledModelName={chosen?.name} modelId={chosen?.id} /></div>
      </section>
      <aside className="rounded-lg border border-pm-ink/15 bg-pm-paper p-5 lg:sticky lg:top-24">
        <p className="text-xs font-bold uppercase tracking-widest text-pm-gold-deep">02 · Votre sélection</p>
        <h2 className="mt-2 font-playfair text-3xl font-semibold text-pm-wine">Talent sélectionné</h2>
        <label className="mt-5 block text-xs font-semibold text-pm-ink/75" htmlFor="talent-select">Choisir un talent</label>
        <select id="talent-select" className="mt-2 min-h-12 w-full rounded-sm border border-pm-ink/20 bg-pm-ivory px-3 text-sm" value={selectedId} onChange={event => setSelectedId(event.target.value)}>
          <option value="">Sans présélection</option>
          {models.map(model=><option key={model.id} value={model.id}>{model.name}</option>)}
        </select>
        {chosen ? <div className="mt-5 flex gap-4 border-t border-pm-ink/10 pt-5">
          <div className="relative h-28 w-20 shrink-0 overflow-hidden rounded-sm bg-pm-sand">{chosen.imageUrl && <Image src={chosen.imageUrl} fill sizes="80px" alt={chosen.name} className="object-cover"/>}</div>
          <div className="min-w-0"><p className="font-playfair text-2xl font-semibold text-pm-wine">{chosen.name}</p><p className="mt-2 text-xs text-pm-ink/65">{[chosen.height,chosen.location].filter(Boolean).join(' · ')}</p><Link href={`/mannequins/${chosen.id}`} className="mt-3 inline-block text-xs font-semibold text-pm-wine underline">Voir le profil</Link></div>
        </div> : <p className="mt-5 text-sm leading-6 text-pm-ink/65">Vous pouvez choisir un profil ici ou indiquer le nom du mannequin dans le formulaire.</p>}
        <p className="mt-6 border-t border-pm-ink/10 pt-4 text-xs leading-5 text-pm-ink/65">La demande ne constitue pas une réservation confirmée. Les disponibilités seront validées par l’agence.</p>
      </aside>
    </div>
  );
}
