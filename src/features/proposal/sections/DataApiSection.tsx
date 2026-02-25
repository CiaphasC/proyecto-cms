import { PremiumCard } from '../components';
import { Icons } from '../icons';

const apiRoutes = [
  { method: 'POST', methodClassName: 'text-emerald-400', path: '/api/leads', description: 'Captura datos' },
  { method: 'POST', methodClassName: 'text-emerald-400', path: '/api/checkout', description: 'Inicia pago' },
  { method: 'POST', methodClassName: 'text-emerald-400', path: '/webhooks/pay', description: 'Validación firma' },
  { method: 'GET', methodClassName: 'text-blue-400', path: '/api/pages/:slug', description: 'Trae UI' },
];

export const DataApiSection = () => (
  <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
    <PremiumCard title="Esquema Relacional SQL" icon={Icons.TiDB}>
      <div className="bg-[#050505] rounded-2xl p-6 border border-white/5 shadow-inner overflow-x-auto min-h-[400px]">
        <pre className="text-[12px] font-mono text-zinc-300 leading-relaxed">
          <span className="text-zinc-600 block mb-2">-- METADATA DE PLATAFORMA</span>
          <span className="text-pink-400 font-bold">sites</span>(id, slug <span className="text-orange-400 italic">unique</span>, domain)
          <span className="text-pink-400 font-bold">pages</span>(id, site_id, slug, content_json)

          <span className="text-zinc-600 block mt-4 mb-2">-- MODELO DE NEGOCIO (LEADS & PAGOS)</span>
          <span className="text-pink-400 font-bold">leads</span>(id, full_name, email, data_json, status)
          <span className="text-pink-400 font-bold">payment_intents</span>(
          {'\n'}  id, lead_id, provider,
          {'\n'}  intent_id <span className="text-orange-400 italic">unique</span>, amount
          {'\n'})
          <span className="text-pink-400 font-bold">payments</span>(id, intent_id, status, paid_at)

          <span className="text-zinc-600 block mt-4 mb-2">-- COLA DE MENSAJERÍA (OUTBOX)</span>
          <span className="text-pink-400 font-bold">outbox_events</span>(
          {'\n'}  id, event_type, payload_json,
          {'\n'}  status, retry_count
          {'\n'})
        </pre>
      </div>
    </PremiumCard>

    <div className="space-y-8">
      <PremiumCard title="Contrato API (REST)">
        <div className="bg-[#050505] rounded-2xl p-5 border border-white/5 overflow-x-auto">
          <table className="w-full text-left text-[12px] font-mono text-zinc-300">
            <tbody className="divide-y divide-white/5">
              {apiRoutes.map((route) => (
                <tr key={route.path}>
                  <td className={`py-3 pr-4 font-bold ${route.methodClassName}`}>{route.method}</td>
                  <td className="py-3 text-white">{route.path}</td>
                  <td className="text-zinc-500 pl-4">{route.description}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </PremiumCard>

      <PremiumCard title="Estructura JSON CMS">
        <div className="bg-[#050505] rounded-2xl p-5 border border-white/5 shadow-inner">
          <pre className="text-[12px] font-mono text-zinc-300">
            {`{
  "page": "consulta-online",
  "blocks": [
    {
      "type": "hero.v1",
      "data": {
        "title": "Asesoría en Agua",
        "price": 50.00
      }
    }
  ]
}`}
          </pre>
        </div>
      </PremiumCard>
    </div>
  </div>
);
