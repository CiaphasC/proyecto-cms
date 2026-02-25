import { PremiumCard } from '../components';
import { Icons } from '../icons';

const functionalRows = [
  {
    icon: Icons.Vercel,
    area: 'Sitio Público',
    build: 'Inicio, Servicios, Consulta, Contacto, Legales.',
    impact: 'Captación visual premium.',
    impactClassName: 'text-zinc-400',
  },
  {
    icon: Icons.Database,
    area: 'Formulario',
    build: 'Captura de datos validada en tiempo real.',
    impact: 'Leads estructurados.',
    impactClassName: 'text-zinc-400',
  },
  {
    icon: Icons.Stripe,
    area: 'Pasarela / Pagos',
    build: 'Checkout real + Webhooks server-side firmados.',
    impact: 'Cobros infalibles.',
    impactClassName: 'text-emerald-400 font-medium',
  },
  {
    icon: Icons.Nextjs,
    area: 'CMS Editable',
    build: 'Sistema propio de gestión con flujo Draft/Publish.',
    impact: 'Autonomía total.',
    impactClassName: 'text-zinc-400',
  },
];

const comparisonRows = [
  {
    request: 'Páginas de servicio completas',
    solution: 'App Router SSR/SSG',
    solutionClassName: 'text-indigo-300 font-mono bg-indigo-500/5 border-l border-indigo-500/20',
  },
  {
    request: 'Formulario Detallado',
    solution: 'React Hook Form + Zod Validations',
    solutionClassName: 'text-indigo-300 font-mono bg-indigo-500/5 border-l border-indigo-500/20',
  },
  {
    request: 'Confirmación automática tras pago',
    solutionClassName: 'text-emerald-400 font-mono bg-emerald-500/5 border-l border-emerald-500/20 flex items-center gap-2',
    solutionNode: (
      <>
        Webhook API → <Icons.N8N size={14} /> n8n Pipeline
      </>
    ),
  },
  {
    request: 'Conversiones GA4/Meta Pixel',
    solution: 'Eventos Server-Side (generate_lead/purchase)',
    solutionClassName: 'text-indigo-300 font-mono bg-indigo-500/5 border-l border-indigo-500/20',
  },
];

export const ScopeSection = () => (
  <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
    <PremiumCard title="Alcance Funcional" icon={Icons.List}>
      <div className="overflow-x-auto rounded-2xl border border-white/10 bg-[#050505]">
        <table className="w-full text-left border-collapse">
          <thead className="bg-white/[0.03]">
            <tr className="text-[11px] uppercase tracking-widest text-zinc-400 font-heading">
              <th className="p-5 font-bold border-b border-white/10">Área</th>
              <th className="p-5 font-bold border-b border-white/10">Qué se construye</th>
              <th className="p-5 font-bold border-b border-white/10 text-emerald-400">Impacto Comercial</th>
            </tr>
          </thead>
          <tbody className="text-[14px] text-zinc-300 divide-y divide-white/5">
            {functionalRows.map((row) => {
              const Icon = row.icon;

              return (
                <tr key={row.area} className="hover:bg-white/[0.02] transition-colors">
                  <td className="p-5 font-heading font-bold text-white flex items-center gap-3">
                    <Icon size={18} /> {row.area}
                  </td>
                  <td className="p-5">{row.build}</td>
                  <td className={`p-5 ${row.impactClassName}`}>{row.impact}</td>
                </tr>
              );
            })}
            <tr className="hover:bg-white/[0.02] transition-colors">
              <td className="p-5 font-heading font-bold text-white flex items-center gap-3">
                <Icons.GA4 size={18} /> Marketing Analytics
              </td>
              <td className="p-5 flex items-center gap-2">
                <Icons.Meta size={16} className="text-blue-400" /> GTM + GA4 + Meta Pixel integrados nativamente.
              </td>
              <td className="p-5 text-blue-400 font-medium">Métricas ROI exactas.</td>
            </tr>
          </tbody>
        </table>
      </div>
    </PremiumCard>

    <PremiumCard title="Comparativa Técnica (Cliente vs Implementación)">
      <div className="overflow-x-auto rounded-2xl border border-white/10 bg-[#050505]">
        <table className="w-full text-left border-collapse">
          <thead className="bg-white/[0.03]">
            <tr className="text-[11px] uppercase tracking-widest text-zinc-400 font-heading">
              <th className="p-5 font-bold border-b border-white/10 flex items-center gap-2">
                <Icons.WordPress size={16} className="text-blue-400" /> Solicitud Original
              </th>
              <th className="p-5 font-bold border-b border-white/10 text-indigo-400">
                <div className="flex items-center gap-2">
                  <Icons.Nextjs size={16} /> Solución Técnica (Next.js)
                </div>
              </th>
            </tr>
          </thead>
          <tbody className="text-[13px] text-zinc-300 divide-y divide-white/5">
            {comparisonRows.map((row) => (
              <tr key={row.request} className="hover:bg-white/[0.02] transition-colors">
                <td className="p-5 text-white">{row.request}</td>
                <td className={`p-5 ${row.solutionClassName}`}>{row.solutionNode ?? row.solution}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </PremiumCard>
  </div>
);
