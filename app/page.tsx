import PillarSection, { Pillar } from '@/components/PillarSection';
import Link from 'next/link';
import Image from 'next/image';

const pillars: Pillar[] = [
  {
    id: 'ingenierie',
    title: 'Ingénierie Minérale',
    description: 'La rigueur structurelle au service de l\'architecture. Conception de dalles et murs en béton haute performance.',
    images: [
      '/images/beton/beton1.jpeg',
      '/images/beton/beton2.jpeg',
      '/images/beton/beton3.jpeg',
      '/images/beton/beton4.jpeg'
    ]
  },
  {
    id: 'surfaces',
    title: 'Surfaces 3D & Peinture',
    description: 'L\'art mural réinventé. Création de textures sculptées et finitions décoratives aux reflets profonds.',
    images: [
      '/images/surface/surface1.jpeg',
      '/images/surface/surface2.jpeg',
      '/images/surface/surface3.jpeg',
      '/images/surface/surface4.jpg',
      '/images/surface/surface5.jpg',
      '/images/surface/surface6.jpg',
      '/images/surface/surface7.jpg',
      '/images/surface/surface8.jpg',
      '/images/surface/surface9.jpg',
      '/images/surface/surface10.jpg',
      '/images/surface/surface11.jpeg',
      '/images/surface/surface12.jpeg'
    ]
  },
  {
    id: 'marbrerie',
    title: 'Marbrerie d\'Art',
    description: 'L’empreinte minérale des hautes terres de Transylvanie révélée par la sculpture. Une rencontre entre la noblesse des Carpathes et l\'art de la structure.',
    images: [
      '/images/marbre/marbre1.png',
      '/images/marbre/marbre2.png',
      '/images/marbre/marbre3.jpg',
      '/images/marbre/marbre4.jpg',
      '/images/marbre/marbre5.jpg',
      '/images/marbre/marbre6.jpg',
      '/images/marbre/marbre7.jpg',
      '/images/marbre/marbre8.jpg',
      '/images/marbre/marbre9.jpg',
      '/images/marbre/marbre10.jpg',
      '/images/marbre/marbre11.jpg',
      '/images/marbre/marbre12.jpg',
      '/images/marbre/marbre13.jpg',
      '/images/marbre/marbre14.jpg'
    ]
  },
  {
    id: 'caves',
    title: 'Caves à Vin de Prestige',
    description: 'Écrins souterrains sur-mesure alliant maîtrise technique et esthétique intemporelle pour vos crus.',
    images: [
      '/images/cave/cave1.jpg',
      '/images/cave/cave2.jpg',
      '/images/cave/cave3.jpg'
    ]
  }
];

export default function Home() {
  return (
    <div className="flex flex-col gap-32 py-0">
      {/* Hero Section */}
      <section className="relative h-[85vh] w-full flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image src="/images/hero-image.jpeg" alt="Maison LuNoÏs Hero" fill className="object-cover opacity-40 grayscale" priority referrerPolicy="no-referrer" />
          <div className="absolute inset-0 bg-gradient-to-b from-background/20 via-transparent to-background"></div>
        </div>
        <div className="relative z-10 text-center max-w-4xl px-6">
          <h1 className="font-headline text-4xl md:text-6xl lg:text-7xl leading-tight tracking-[0.05em] mb-6">
            LuNoÏs : L&apos;Art de la Structure,<br/>l&apos;Excellence du Geste
          </h1>
          <p className="font-body text-lg md:text-xl text-on-surface/80 mb-12 max-w-2xl mx-auto">
            Ateliers d&apos;artisanat minéral à Toulon, dans le Var (83).
          </p>
          <Link href="/etude-projet" className="inline-block bg-primary text-[#131313] rounded-full px-10 py-5 font-headline uppercase tracking-widest text-sm hover:brightness-110 transition-all duration-500">
            Initier une étude de projet
          </Link>
        </div>
      </section>

      {/* Pillars */}
      <section className="px-6 md:px-12 max-w-7xl mx-auto w-full">
        <div className="mb-24 flex flex-col items-start max-w-2xl">
          <span className="text-primary font-headline tracking-[0.2em] uppercase text-xs mb-4">L&apos;Expertise</span>
          <h2 className="font-headline text-3xl md:text-5xl tracking-[0.05em] leading-snug">Quatre domaines, une signature unique.</h2>
        </div>
        <div className="flex flex-col gap-32">
          {pillars.map((pillar, index) => (
            <PillarSection key={pillar.id} pillar={pillar} reverse={index % 2 !== 0} />
          ))}
        </div>
      </section>
    </div>
  );
}
