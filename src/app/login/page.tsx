import { Suspense } from 'react';
import LoginForm from '@/components/auth/LoginForm';

export const metadata = { title: 'Connexion | Perfect Models Management', robots: { index: false, follow: false } };

export default function Page() {
  return (
    <main className="min-h-screen bg-pm-ivory text-pm-ink">
      <div className="grid min-h-screen lg:grid-cols-[1.05fr_.95fr]">
        <section className="relative hidden overflow-hidden border-r border-pm-ink/10 bg-pm-wine text-white p-10 lg:flex lg:flex-col lg:justify-between xl:p-14">
          <div className="absolute -left-16 bottom-0 font-playfair text-[18rem] font-black italic leading-none text-white/5">PMM</div>
          <div className="absolute inset-x-10 top-24 h-px bg-pm-gold/50" aria-hidden="true" />
          <p className="editorial-kicker relative text-pm-gold-light">Perfect Models Management</p>
          <div className="relative max-w-xl pb-10">
            <h1 className="font-playfair text-5xl font-semibold leading-tight xl:text-[64px]">Rejoignez l’élite du mannequinat en Afrique centrale.</h1>
            <p className="mt-6 max-w-md text-sm leading-7 text-white/75">Accédez à votre profil, vos informations agence et aux outils réservés aux membres Perfect Models Management.</p>
          </div>
        </section>
        <section className="flex min-h-screen items-center justify-center px-5 py-12 sm:px-8 lg:px-12">
          <Suspense fallback={<div className="text-sm text-pm-ink/40">Chargement…</div>}><LoginForm /></Suspense>
        </section>
      </div>
    </main>
  );
}
