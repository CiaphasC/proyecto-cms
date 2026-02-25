import { useRef, useState } from 'react';
import type { ReactNode } from 'react';

import { mainTabs } from './data';
import { useThreeBackground } from './hooks';
import { Icons } from './icons';
import {
  ArchitectureSection,
  AutomationSection,
  DataApiSection,
  ResearchSection,
  RoadmapSection,
  ScopeSection,
} from './sections';
import type { MainTabId } from './types';

const sectionsByTab: Record<MainTabId, ReactNode> = {
  diagrama: <ArchitectureSection />,
  alcance: <ScopeSection />,
  automatizacion: <AutomationSection />,
  datos: <DataApiSection />,
  investigacion: <ResearchSection />,
  fases: <RoadmapSection />,
};

export const ProposalDashboard = () => {
  const [activeTab, setActiveTab] = useState<MainTabId>('diagrama');
  const canvas3DRef = useRef<HTMLCanvasElement | null>(null);

  useThreeBackground(canvas3DRef);

  return (
    <div className="min-h-screen bg-[#030712] text-zinc-300 font-body relative overflow-auto antialiased selection:bg-indigo-500/30 selection:text-white">
      <div className="fixed top-[-10%] left-1/2 -translate-x-1/2 w-full max-w-[1000px] h-[700px] bg-indigo-600/15 rounded-full blur-[140px] pointer-events-none z-0" />
      <div className="fixed bottom-[-10%] right-[-10%] w-[600px] h-[600px] bg-emerald-600/10 rounded-full blur-[140px] pointer-events-none z-0" />
      <canvas ref={canvas3DRef} className="fixed inset-0 z-0 pointer-events-none opacity-80" />
      <div
        className="fixed inset-0 z-0 opacity-[0.015] pointer-events-none mix-blend-screen"
        style={{
          backgroundImage: 'linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)',
          backgroundSize: '24px 24px',
        }}
      />

      <main className="relative z-10 w-full max-w-[1150px] mx-auto pt-16 pb-24 px-6 md:px-10">
        <header className="text-center mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/[0.03] border border-white/10 mb-5 backdrop-blur-md shadow-lg">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
            </span>
            <span className="text-[11px] font-heading font-bold tracking-widest text-zinc-300 uppercase flex items-center gap-2">
              Propuesta Técnica <Icons.Nextjs size={12} /> Next.js + <Icons.NestJS size={12} /> NestJS
            </span>
          </div>
          <h1 className="text-4xl md:text-[3.5rem] leading-tight font-extrabold text-transparent bg-clip-text bg-gradient-to-b from-white via-white to-white/60 font-heading tracking-tight mb-4">
            Plataforma de Consultas Pagadas
          </h1>
          <p className="text-lg text-zinc-400 max-w-2xl mx-auto font-medium">
            Arquitectura escalable para captación de leads, cobros automatizados de alta disponibilidad y medición precisa de
            conversiones.
          </p>
        </header>

        <div className="sticky top-6 z-50 flex flex-wrap justify-center gap-2 bg-[#0a0a0a]/80 p-2 rounded-2xl border border-white/10 w-max mx-auto mb-14 backdrop-blur-xl shadow-[0_8px_32px_0_rgba(0,0,0,0.4)] ring-1 ring-white/5">
          {mainTabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;

            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2.5 px-5 py-2.5 rounded-xl text-[13px] font-bold font-heading transition-all duration-300 ${
                  isActive
                    ? 'bg-white/10 text-white shadow-md border border-white/10'
                    : 'text-zinc-400 hover:text-white hover:bg-white/5 border border-transparent'
                }`}
              >
                <Icon /> {tab.label}
              </button>
            );
          })}
        </div>

        {sectionsByTab[activeTab]}
      </main>
    </div>
  );
};
