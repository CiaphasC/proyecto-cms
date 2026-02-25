import { PremiumCard } from '../components';
import { Icons } from '../icons';

const researchRows = [
  {
    technology: (
      <>
        <Icons.Vercel size={18} className="text-white" /> Vercel Hobby
      </>
    ),
    limitation: 'Limitado a 100 deploys/día.',
    solution: 'CMS carga data vía API, no dispara Rebuilds.',
  },
  {
    technology: (
      <>
        <Icons.Nodejs size={18} className="text-emerald-500" /> Vercel Functions
      </>
    ),
    limitation: 'Timeouts de 10s en plan Free.',
    solution: 'Backend pesado mudado a Hostinger VPS.',
  },
  {
    technology: (
      <>
        <Icons.TiDB size={18} className="text-indigo-400" /> TiDB Starter
      </>
    ),
    limitation: '50M RU/mes. Throttling si se excede.',
    solution: 'Implementación de Caché en el API NestJS.',
  },
  {
    technology: (
      <>
        <Icons.Cloudflare size={18} className="text-orange-400" /> R2 Storage
      </>
    ),
    limitation: 'r2.dev rate-limited, CORS estricto.',
    solution: 'S3 API + Custom Domain para producción.',
  },
  {
    technology: (
      <>
        <Icons.N8N size={18} className="text-rose-400" /> n8n Escalable
      </>
    ),
    limitation: 'SQLite falla en producción pesada.',
    solution: (
      <>
        Setup en Hostinger con <Icons.Postgres className="inline w-3 h-3" /> Postgres y <Icons.Redis className="inline w-3 h-3" /> Redis.
      </>
    ),
  },
  {
    technology: (
      <>
        <Icons.Meta size={18} className="text-blue-500" /> Meta / GA4
      </>
    ),
    limitation: 'Doble disparo desde cliente y servidor.',
    solution: 'Deduplicación estricta y eventos 100% Server-Side.',
  },
];

export const ResearchSection = () => (
  <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
    <PremiumCard title="Validación Técnica y Restricciones" icon={Icons.Search}>
      <p className="text-[14px] text-zinc-400 mb-6">
        Investigación aplicada para garantizar escalabilidad sin incurrir en costos ocultos durante la primera fase.
      </p>
      <div className="overflow-x-auto rounded-2xl border border-white/10 bg-[#050505]">
        <table className="w-full text-left border-collapse">
          <thead className="bg-white/[0.03]">
            <tr className="text-[11px] uppercase tracking-widest text-zinc-400 font-heading">
              <th className="p-5 font-bold border-b border-white/10">Tecnología</th>
              <th className="p-5 font-bold border-b border-white/10">Limitación Encontrada</th>
              <th className="p-5 font-bold border-b border-white/10 text-indigo-400">Solución Aplicada en Arquitectura</th>
            </tr>
          </thead>
          <tbody className="text-[13px] text-zinc-300 divide-y divide-white/5">
            {researchRows.map((row, index) => (
              <tr key={index} className="hover:bg-white/[0.02] transition-colors">
                <td className="p-5 font-heading font-bold text-white flex items-center gap-3">{row.technology}</td>
                <td className="p-5 font-mono text-xs text-zinc-400">{row.limitation}</td>
                <td className="p-5 text-indigo-300">{row.solution}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </PremiumCard>
  </div>
);
