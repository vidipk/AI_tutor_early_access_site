'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';

export default function SiteNavbar() {
  const [isLightSurface, setIsLightSurface] = useState(false);

  const jump = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  useEffect(() => {
    const updateSurface = () => {
      const headerProbeY = 96;
      const element = document.elementFromPoint(window.innerWidth / 2, headerProbeY);
      const section = element?.closest('section');
      const sectionClasses = section?.className.toString() ?? '';
      const isDarkSection = section?.id === 'hero' || sectionClasses.includes('#091120') || sectionClasses.includes('#0c172b');

      setIsLightSurface(!isDarkSection);
    };

    updateSurface();
    window.addEventListener('scroll', updateSurface, { passive: true });
    window.addEventListener('resize', updateSurface);

    return () => {
      window.removeEventListener('scroll', updateSurface);
      window.removeEventListener('resize', updateSurface);
    };
  }, []);

  return (
    <motion.header
      initial={{ opacity: 0, y: -18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.65 }}
      className={`sticky top-0 z-50 border-b backdrop-blur-2xl transition-colors duration-300 ${
        isLightSurface ? 'border-slate-200/80 bg-white/82 shadow-[0_12px_35px_rgba(15,23,42,0.08)]' : 'border-white/10 bg-slate-950/72'
      }`}
    >
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <button onClick={() => jump('hero')} className="flex items-center gap-3 text-left">
          <span
            className={`relative flex h-12 w-14 items-center justify-center overflow-hidden rounded-2xl border shadow-[0_10px_30px_rgba(2,8,23,0.22)] transition-colors duration-300 ${
              isLightSurface ? 'border-slate-200 bg-slate-950/5' : 'border-white/10 bg-black/30'
            }`}
          >
            <Image
              src="/skillentia-logo.png"
              alt="Skillentia Tech"
              width={218}
              height={191}
              priority
              className="h-11 w-auto object-contain"
            />
          </span>
          <span className="hidden sm:block">
            <span className="block text-[11px] uppercase tracking-[0.26em] text-blue-200/70"></span>
            <span className="mt-1 block text-base font-semibold tracking-[-0.02em] text-white"></span>
          </span>
        </button>

        <nav className="hidden items-center gap-1 md:flex">
          {[
            ['About', 'about'],
            ['Platform', 'platform'],
            ['Modes', 'modes'],
            ['Modules', 'modules'],
            ['Journey', 'how-it-works'],
            ['FAQ', 'faq'],
          ].map(([label, id]) => (
            <button
              key={id}
              onClick={() => jump(id)}
              className={`rounded-full px-4 py-2 text-sm transition ${
                isLightSurface
                  ? 'text-slate-700 hover:bg-slate-950/[0.06] hover:text-slate-950'
                  : 'text-slate-200 hover:bg-white/[0.08] hover:text-white'
              }`}
            >
              {label}
            </button>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <button
            onClick={() => jump('waitlist')}
            className={`hidden rounded-full border px-4 py-2 text-sm font-medium transition sm:block ${
              isLightSurface
                ? 'border-slate-300 text-slate-800 hover:bg-slate-950/[0.05]'
                : 'border-white/15 text-white hover:bg-white/10'
            }`}
          >
            Join waitlist
          </button>
          <button
            onClick={() => jump('waitlist')}
            className="rounded-full bg-blue-500 px-4 py-2 text-sm font-semibold text-white shadow-[0_14px_40px_rgba(59,130,246,0.24)] transition hover:bg-blue-400"
          >
            Start IELTS Prep
          </button>
        </div>
      </div>
    </motion.header>
  );
}
