import { PremiumCard } from '../components';
import { Icons } from '../icons';

const automationRows = [
  {
    title: 'Lead Creado',
    event: 'lead.created',
    eventColor: 'text-blue-400',
    eventIcon: Icons.Database,
    action: 'Correo al equipo + Confirmación de recepción al cliente.',
    kpi: 'Respuesta < 1 min',
    kpiClassName: 'text-emerald-400',
  },
  {
    title: 'Pago Confirmado',
    event: 'payment.completed',
    eventColor: 'text-emerald-400',
    eventIcon: Icons.Stripe,
    action: 'Comprobante al usuario y alta en registro financiero.',
    kpi: 'Facturación ágil',
    kpiClassName: 'text-emerald-400',
  },
  {
    title: 'Pago Fallido',
    event: 'payment.failed',
    eventColor: 'text-orange-400',
    eventIcon: Icons.Stripe,
    action: 'Alerta interna y link de recuperación enviado al usuario.',
    kpi: 'Retención de Venta',
    kpiClassName: 'text-orange-400',
  },
  {
    title: 'Resumen Diario',
    event: 'cron.daily',
    eventColor: 'text-violet-400',
    eventIcon: Icons.Calendar,
    action: 'Reporte consolidado de Leads vs Conversiones (Email).',
    kpi: 'Control de Gerencia',
    kpiClassName: 'text-violet-400',
  },
];

export const AutomationSection = () => (
  <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
    <PremiumCard title="Motor Operativo (n8n + Outbox)" icon={Icons.Zap}>
      <p className="text-[15px] text-zinc-400 mb-8 leading-relaxed max-w-3xl flex items-start gap-4">
        <Icons.N8N size={40} className="text-rose-400 mt-1 flex-shrink-0" />
        <span>
          Reemplazamos el envío tradicional de correos por <strong className="text-white">n8n</strong> en un VPS propio. Al usar el
          patrón <em>Outbox</em>, los eventos se guardan en la <Icons.Postgres size={16} className="inline text-blue-400 mx-1" /> base de
          datos antes de enviarse, garantizando que ninguna notificación o confirmación de cliente se pierda jamás.
        </span>
      </p>

      <div className="overflow-x-auto rounded-2xl border border-white/10 bg-[#050505] mb-8">
        <table className="w-full text-left border-collapse">
          <thead className="bg-white/[0.03]">
            <tr className="text-[11px] uppercase tracking-widest text-zinc-400 font-heading">
              <th className="p-5 font-bold border-b border-white/10">Flujo Comercial</th>
              <th className="p-5 font-bold border-b border-white/10">Disparador (Evento)</th>
              <th className="p-5 font-bold border-b border-white/10">Acción Ejecutada</th>
              <th className="p-5 font-bold border-b border-white/10 text-emerald-400">KPI Operativo</th>
            </tr>
          </thead>
          <tbody className="text-[13px] text-zinc-300 divide-y divide-white/5">
            {automationRows.map((row) => {
              const EventIcon = row.eventIcon;

              return (
                <tr key={row.title} className="hover:bg-white/[0.02] transition-colors">
                  <td className="p-5 font-heading font-bold text-white">{row.title}</td>
                  <td className="p-5">
                    <span
                      className={`px-3 py-1 bg-white/5 rounded-md text-[11px] font-mono ${row.eventColor} border border-white/10 flex items-center gap-2 w-max`}
                    >
                      <EventIcon size={12} /> {row.event}
                    </span>
                  </td>
                  <td className="p-5">{row.action}</td>
                  <td className={`p-5 ${row.kpiClassName}`}>{row.kpi}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </PremiumCard>
  </div>
);
