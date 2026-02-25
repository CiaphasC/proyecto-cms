import { PremiumCard } from '../components';
import { roadmapPhases } from '../data';
import { Icons } from '../icons';

export const RoadmapSection = () => (
  <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
    <PremiumCard title="Cronograma de Ejecución (Fases - 35 Días Totales)" icon={Icons.Calendar}>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {roadmapPhases.map((phase) => {
          const PhaseIcon = phase.icon;

          return (
            <div
              key={phase.f}
              className="bg-white/[0.02] border border-white/10 rounded-2xl p-6 relative overflow-hidden group hover:bg-white/[0.04] transition-all duration-300 hover:border-indigo-500/50 hover:-translate-y-1"
            >
              <div className="absolute top-0 left-0 w-1.5 h-full bg-gradient-to-b from-indigo-500 to-indigo-900 opacity-50 group-hover:opacity-100 transition-opacity" />
              <div className="flex justify-between items-center mb-4">
                <span className="text-indigo-400 font-bold font-heading text-lg">{phase.f}</span>
                <span className="text-[10px] bg-white/10 px-2.5 py-1 rounded-md text-zinc-300 font-mono font-bold tracking-widest uppercase">{phase.d}</span>
              </div>
              <h4 className="text-white font-bold font-heading text-[15px] flex items-center gap-2">
                <PhaseIcon size={16} className="text-zinc-400" /> {phase.t}
              </h4>
            </div>
          );
        })}
      </div>
    </PremiumCard>
  </div>
);
