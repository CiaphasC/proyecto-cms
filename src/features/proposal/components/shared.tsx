import type { FlowArrowProps, FlowNodeProps, PremiumCardProps } from '../types';

export const PremiumCard = ({ children, className = '', title, icon: Icon }: PremiumCardProps) => (
  <section
    className={`bg-[#0a0a0a]/70 backdrop-blur-2xl border border-white/[0.08] shadow-[0_8px_32px_0_rgba(0,0,0,0.5)] rounded-3xl p-8 relative overflow-hidden group ${className}`}
  >
    <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
    {title && (
      <h2 className="text-2xl font-heading font-bold text-white mb-6 flex items-center gap-3 tracking-tight">
        {Icon && (
          <span className="p-2 rounded-xl bg-white/5 border border-white/10 shadow-inner">
            <Icon size={20} className="text-indigo-400" />
          </span>
        )}
        {title}
      </h2>
    )}
    <div className="relative z-10">{children}</div>
  </section>
);

export const FlowArrow = ({ vertical = true, color = 'text-white/20', glow = false }: FlowArrowProps) =>
  vertical ? (
    <div className="flex flex-col items-center my-1.5 opacity-80">
      <div className={`w-[2px] h-8 ${glow ? 'bg-gradient-to-b from-indigo-500/50 to-indigo-500' : 'bg-white/10'}`} />
      <svg className={`w-5 h-5 -mt-2.5 ${glow ? 'text-indigo-400' : color}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
      </svg>
    </div>
  ) : (
    <div className="flex items-center mx-1.5 opacity-80">
      <div className={`h-[2px] w-8 ${glow ? 'bg-gradient-to-r from-indigo-500/50 to-indigo-500' : 'bg-white/10'}`} />
      <svg
        className={`w-5 h-5 -ml-2.5 rotate-[-90deg] ${glow ? 'text-indigo-400' : color}`}
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
      >
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
      </svg>
    </div>
  );

export const FlowNode = ({ title, subtitle, iconColorClass, icon: Icon, main = false }: FlowNodeProps) => (
  <div
    className={`px-5 py-3.5 rounded-2xl border flex items-center gap-4 transition-all duration-300 hover:-translate-y-1 shadow-xl
    ${main ? 'bg-gradient-to-b from-[#111] to-[#0a0a0a] border-indigo-500/30 shadow-[0_0_40px_-10px_rgba(99,102,241,0.2)]' : 'bg-white/[0.03] border-white/10 hover:border-white/20'}`}
  >
    {Icon && (
      <div className={`p-2.5 rounded-xl bg-white/5 border border-white/5 shadow-inner ${iconColorClass}`}>
        <Icon size={20} />
      </div>
    )}
    <div className="text-left">
      <div className="font-heading font-bold text-[15px] text-white tracking-tight leading-tight">{title}</div>
      {subtitle && <div className="text-[12px] text-zinc-400 font-medium mt-0.5">{subtitle}</div>}
    </div>
  </div>
);
