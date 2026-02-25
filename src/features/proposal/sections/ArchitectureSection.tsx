import { useState } from 'react';

import { FlowArrow, FlowNode, PremiumCard } from '../components';
import { NODE_HEIGHT, NODE_WIDTH, edgesData } from '../data';
import { useDraggableNodes } from '../hooks';
import { Icons } from '../icons';
import type { ArchitectureSubTabId } from '../types';
import { generatePath, getAnchorPoint } from '../utils/diagram';

export const ArchitectureSection = () => {
  const [arqSubTab, setArqSubTab] = useState<ArchitectureSubTabId>('interactivo');
  const { nodes, draggingId, handlePointerDown } = useDraggableNodes(arqSubTab === 'interactivo');

  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="flex justify-center mb-8">
        <div className="inline-flex bg-[#0a0a0a]/80 p-1.5 rounded-xl border border-white/10 shadow-inner backdrop-blur-md">
          <button
            onClick={() => setArqSubTab('interactivo')}
            className={`px-6 py-2 rounded-lg text-xs font-heading font-bold uppercase tracking-wider transition-all duration-300 ${
              arqSubTab === 'interactivo' ? 'bg-white/10 text-white shadow' : 'text-zinc-500 hover:text-zinc-300'
            }`}
          >
            Visualizador Dinámico
          </button>
          <button
            onClick={() => setArqSubTab('estaticos')}
            className={`px-6 py-2 rounded-lg text-xs font-heading font-bold uppercase tracking-wider transition-all duration-300 ${
              arqSubTab === 'estaticos' ? 'bg-white/10 text-white shadow' : 'text-zinc-500 hover:text-zinc-300'
            }`}
          >
            Mapas de Despliegue
          </button>
        </div>
      </div>

      {arqSubTab === 'interactivo' && (
        <div className="space-y-8 animate-in fade-in duration-300">
          <PremiumCard title="El Paradigma Moderno (vs WordPress)">
            <div className="space-y-4 text-[14px] leading-relaxed text-zinc-300">
              <p>
                Para campañas de conversión (Meta Ads/Google Ads), depender de plugins de{' '}
                <Icons.WordPress className="inline w-4 h-4 text-blue-400 mb-1" /> WordPress genera inconsistencias en la data y
                caídas en el embudo. Proponemos una arquitectura <strong className="text-white">Server-First</strong> con Next.js y
                NestJS.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6">
                <div className="bg-white/[0.02] p-5 rounded-2xl border border-white/[0.05] hover:border-emerald-500/30 transition-colors">
                  <strong className="text-emerald-400 flex items-center gap-2 mb-1.5 font-heading text-base">
                    <Icons.Nextjs size={18} /> Performance Inmediata
                  </strong>{' '}
                  Tiempos de carga ultrarrápidos, previniendo abandonos.
                </div>
                <div className="bg-white/[0.02] p-5 rounded-2xl border border-white/[0.05] hover:border-blue-500/30 transition-colors">
                  <strong className="text-blue-400 flex items-center gap-2 mb-1.5 font-heading text-base">
                    <Icons.Meta size={18} /> Trazabilidad Exacta
                  </strong>{' '}
                  Disparo de pixel solo tras validación en servidor (Webhook).
                </div>
                <div className="bg-white/[0.02] p-5 rounded-2xl border border-white/[0.05] hover:border-violet-500/30 transition-colors">
                  <strong className="text-violet-400 flex items-center gap-2 mb-1.5 font-heading text-base">
                    <Icons.Database size={18} /> Gestión Autónoma
                  </strong>{' '}
                  CMS a medida; edita contenido sin código y sin plugins.
                </div>
                <div className="bg-white/[0.02] p-5 rounded-2xl border border-white/[0.05] hover:border-rose-500/30 transition-colors">
                  <strong className="text-rose-400 flex items-center gap-2 mb-1.5 font-heading text-base">
                    <Icons.N8N size={18} /> Automatización n8n
                  </strong>{' '}
                  Operaciones de negocio, correos y alertas en piloto automático.
                </div>
              </div>
            </div>
          </PremiumCard>

          <section className="relative w-full h-[880px] bg-[#0a0a0a]/60 border border-white/10 rounded-3xl backdrop-blur-2xl overflow-hidden flex justify-center shadow-[0_20px_60px_-15px_rgba(0,0,0,0.7)] ring-1 ring-white/5">
            <div className="absolute top-6 left-8 z-20 text-[11px] uppercase tracking-widest text-zinc-400 font-bold font-heading bg-white/5 px-4 py-2 rounded-full border border-white/10 backdrop-blur-md">
              Lienzo Interactivo (Drag & Drop)
            </div>
            <div className="relative w-[1000px] h-full flex-shrink-0">
              <svg className="absolute inset-0 pointer-events-none w-full h-full z-0 overflow-visible">
                {edgesData.map((edge) => {
                  const fromNode = nodes[edge.from];
                  const toNode = nodes[edge.to];
                  if (!fromNode || !toNode) return null;

                  const start = getAnchorPoint(fromNode, edge.fromAnchor);
                  const end = getAnchorPoint(toNode, edge.toAnchor);
                  const path = generatePath(start, end, edge.fromAnchor, edge.toAnchor);

                  return (
                    <g key={edge.id}>
                      <path d={path} fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="3" />
                      {edge.animated && (
                        <path d={path} fill="none" stroke="url(#flowGradient)" strokeWidth="2.5" strokeDasharray="8 16">
                          <animate attributeName="stroke-dashoffset" from="48" to="0" dur="1.5s" repeatCount="indefinite" />
                        </path>
                      )}
                    </g>
                  );
                })}
                <defs>
                  <linearGradient id="flowGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="rgba(99, 102, 241, 0.2)" />
                    <stop offset="50%" stopColor="rgba(99, 102, 241, 0.8)" />
                    <stop offset="100%" stopColor="rgba(99, 102, 241, 0.2)" />
                  </linearGradient>
                </defs>
              </svg>

              {Object.values(nodes).map((node) => {
                const isDragging = draggingId === node.id;
                const Icon = node.icon;

                return (
                  <div
                    key={node.id}
                    onPointerDown={(event) => handlePointerDown(event, node.id)}
                    style={{ left: node.x - NODE_WIDTH / 2, top: node.y - NODE_HEIGHT / 2, width: NODE_WIDTH, height: NODE_HEIGHT }}
                    className={`absolute flex flex-col p-4.5 rounded-[22px] backdrop-blur-3xl transition-all duration-200 cursor-grab active:cursor-grabbing select-none
                              ${isDragging ? 'bg-[#18181b]/95 border border-indigo-500/50 shadow-[0_0_50px_-10px_rgba(99,102,241,0.4)] scale-105 z-50' : 'bg-white/[0.04] border border-white/10 shadow-2xl z-10 hover:border-white/25 hover:bg-white/[0.06] hover:-translate-y-1'}`}
                  >
                    <div className="flex items-center gap-4 w-full">
                      <div className={`flex-shrink-0 p-3.5 rounded-2xl bg-gradient-to-br ${node.color} ${node.iconColor || 'text-white'} shadow-lg ring-1 ring-white/20`}>
                        <Icon size={26} />
                      </div>
                      <div className="flex-1 text-left overflow-hidden">
                        <h3 className="font-heading font-extrabold text-[17px] text-white leading-tight mb-0.5 tracking-tight truncate">{node.title}</h3>
                        <p className="text-[12.5px] text-zinc-400 font-medium truncate">{node.subtitle}</p>
                      </div>
                    </div>
                    <div className="flex gap-2 mt-auto pt-3.5 border-t border-white/5">
                      {node.tags.map((tag) => (
                        <span
                          key={`${node.id}-${tag}`}
                          className="px-2.5 py-0.5 bg-white/5 text-[10px] text-zinc-300 font-mono rounded-md font-medium uppercase tracking-widest border border-white/10 shadow-inner"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
        </div>
      )}

      {arqSubTab === 'estaticos' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 animate-in fade-in duration-300">
          <PremiumCard title="Diagrama de Contexto (Vista Lógica)" icon={Icons.Map}>
            <div className="bg-[#050505] rounded-2xl p-8 border border-white/5 shadow-inner flex flex-col items-center justify-center min-h-[420px]">
              <div className="bg-white/10 px-5 py-2 rounded-full text-white text-[11px] font-heading font-bold uppercase tracking-widest border border-white/10">
                Usuario Final
              </div>
              <FlowArrow color="text-zinc-600" />

              <div className="bg-gradient-to-br from-blue-900/30 to-blue-900/10 border border-blue-500/30 px-6 py-4 rounded-2xl flex items-center gap-4 w-full max-w-sm">
                <Icons.Vercel size={24} className="text-blue-400" />
                <div>
                  <div className="text-white text-sm font-extrabold font-heading">
                    Web Next pública <span className="text-zinc-500 font-normal">| Vercel</span>
                  </div>
                  <div className="text-[10px] text-zinc-400 mt-2 flex items-center gap-2 font-mono uppercase">
                    Tracking:{' '}
                    <span className="bg-white/5 border border-white/10 px-1.5 py-0.5 rounded flex items-center gap-1">GTM</span> →{' '}
                    <span className="bg-white/5 border border-white/10 px-1.5 py-0.5 rounded flex items-center gap-1">
                      <Icons.GA4 size={10} /> <Icons.Meta size={10} />
                    </span>
                  </div>
                </div>
              </div>
              <FlowArrow glow />

              <FlowNode
                icon={Icons.NestJS}
                title="API NestJS Core"
                subtitle="Hostinger VPS"
                colorClass="bg-gradient-to-r from-emerald-900/30 to-emerald-900/10"
                borderClass="border-emerald-500/40"
                iconColorClass="text-emerald-400"
              />

              <div className="flex flex-col items-center opacity-70">
                <div className="w-px h-6 bg-white/20" />
                <div className="w-72 border-t border-white/20 relative">
                  <div className="absolute -left-px top-0 w-px h-6 bg-white/20" />
                  <div className="absolute left-1/2 -translate-x-1/2 top-0 w-px h-6 bg-white/20" />
                  <div className="absolute -right-px top-0 w-px h-6 bg-white/20" />
                </div>
              </div>

              <div className="flex gap-4 w-full justify-center">
                <FlowNode icon={Icons.TiDB} title="TiDB Cloud" colorClass="bg-white/5" borderClass="border-white/10" iconColorClass="text-indigo-400" />
                <FlowNode
                  icon={Icons.Cloudflare}
                  title="Cloudflare R2"
                  colorClass="bg-white/5"
                  borderClass="border-white/10"
                  iconColorClass="text-orange-400"
                />
                <div className="flex flex-col items-center">
                  <FlowNode
                    icon={Icons.Stripe}
                    title="Pasarela Pago"
                    colorClass="bg-white/5"
                    borderClass="border-white/10"
                    iconColorClass="text-violet-400"
                  />
                  <FlowArrow color="text-zinc-600" />
                  <div className="text-[10px] font-mono bg-zinc-900 px-3 py-1 rounded border border-zinc-700 text-zinc-400">Webhook Firmado</div>
                </div>
              </div>
            </div>
          </PremiumCard>

          <PremiumCard title="Mapa de Despliegue Físico" icon={Icons.List}>
            <div className="bg-[#050505] rounded-2xl p-6 border border-white/5 shadow-inner flex flex-col gap-5 min-h-[420px]">
              <div className="bg-gradient-to-r from-blue-900/10 to-transparent border border-blue-900/30 rounded-2xl p-5">
                <div className="flex items-center gap-3 text-white font-bold font-heading mb-4 text-[15px]">
                  <Icons.Vercel size={20} className="text-blue-400" /> Edge Platform (Vercel)
                </div>
                <ul className="space-y-3 text-xs font-mono text-zinc-400 ml-2">
                  <li className="flex items-center gap-3">
                    <span className="p-1 rounded-md bg-white/10 text-white border border-white/20">
                      <Icons.Nextjs size={14} />
                    </span>{' '}
                    site-public (App Router)
                  </li>
                  <li className="flex items-center gap-3">
                    <span className="p-1 rounded-md bg-white/10 text-white border border-white/20">
                      <Icons.Nextjs size={14} />
                    </span>{' '}
                    cms-studio (Admin UI)
                  </li>
                </ul>
              </div>

              <div className="bg-gradient-to-r from-emerald-900/10 to-transparent border border-emerald-900/30 rounded-2xl p-5">
                <div className="flex items-center gap-3 text-emerald-400 font-bold font-heading mb-4 text-[15px]">
                  <Icons.Docker size={20} /> Compute Instance (Hostinger VPS)
                </div>
                <div className="grid grid-cols-2 gap-y-3 gap-x-2 text-xs font-mono text-zinc-400 ml-2">
                  <li className="flex items-center gap-3">
                    <span className="p-1 rounded-md bg-emerald-500/20 text-emerald-400">
                      <Icons.Nginx size={14} />
                    </span>{' '}
                    reverse-proxy
                  </li>
                  <li className="flex items-center gap-3">
                    <span className="p-1 rounded-md bg-emerald-500/20 text-emerald-400">
                      <Icons.NestJS size={14} />
                    </span>{' '}
                    api-core
                  </li>
                  <li className="flex items-center gap-3">
                    <span className="p-1 rounded-md bg-rose-500/20 text-rose-400">
                      <Icons.N8N size={14} />
                    </span>{' '}
                    n8n-main
                  </li>
                  <li className="flex items-center gap-3">
                    <span className="p-1 rounded-md bg-rose-500/20 text-rose-400">
                      <Icons.N8N size={14} />
                    </span>{' '}
                    n8n-worker
                  </li>
                  <li className="flex items-center gap-3">
                    <span className="p-1 rounded-md bg-red-500/20 text-red-400">
                      <Icons.Redis size={14} />
                    </span>{' '}
                    redis-queue
                  </li>
                  <li className="flex items-center gap-3">
                    <span className="p-1 rounded-md bg-blue-500/20 text-blue-400">
                      <Icons.Postgres size={14} />
                    </span>{' '}
                    postgres-n8n
                  </li>
                </div>
              </div>

              <div className="flex gap-3 text-[11px] font-mono text-zinc-500 mt-2 px-2">
                <span className="flex items-center gap-1.5">
                  <Icons.TiDB size={14} /> TiDB Cloud
                </span>
                <span className="flex items-center gap-1.5">
                  <Icons.Cloudflare size={14} /> R2 Media
                </span>
                <span className="flex items-center gap-1.5">
                  <Icons.Stripe size={14} /> Pasarelas
                </span>
              </div>
            </div>
          </PremiumCard>

          <PremiumCard title="Flujo Final: Trazabilidad y Datos" className="lg:col-span-2" icon={Icons.Code}>
            <div className="bg-[#050505] rounded-2xl p-10 border border-white/5 shadow-inner flex flex-col items-center overflow-x-auto relative min-h-[500px]">
              <div className="flex flex-col items-center">
                <div className="px-6 py-2 bg-white/5 border border-white/10 rounded-full text-white text-xs font-bold font-heading uppercase tracking-widest shadow-lg">
                  Operador
                </div>
                <FlowArrow color="text-zinc-600" />
                <FlowNode icon={Icons.Nextjs} title="CMS Studio" subtitle="Vercel App" iconColorClass="text-zinc-300" />
                <FlowArrow glow />
              </div>

              <div className="flex items-center gap-0 w-full justify-center z-10">
                <FlowNode icon={Icons.Vercel} title="Front Público" subtitle="Sitio Cliente" iconColorClass="text-blue-400" />
                <FlowArrow vertical={false} glow />

                <div className="px-8 py-5 bg-gradient-to-b from-[#111] to-[#050505] border border-emerald-500/40 rounded-2xl text-center shadow-[0_0_50px_-10px_rgba(16,185,129,0.25)] relative">
                  <div className="absolute inset-0 bg-emerald-500/5 rounded-2xl pointer-events-none" />
                  <div className="text-white font-extrabold font-heading text-xl flex items-center gap-3 justify-center mb-1">
                    <Icons.NestJS size={24} className="text-emerald-400" /> API NestJS
                  </div>
                  <div className="text-[11px] text-emerald-400 font-mono tracking-widest uppercase mb-3">Motor Central</div>
                  <div className="text-[10px] text-zinc-300 bg-white/5 border border-white/10 px-3 py-1.5 rounded-lg flex gap-2">
                    <span>Auth</span>•<span>Pagos</span>•<span>Webhooks</span>
                  </div>
                </div>

                <FlowArrow vertical={false} glow />
                <FlowNode icon={Icons.TiDB} title="TiDB Cloud" subtitle="SQL Transaccional" iconColorClass="text-indigo-400" />
              </div>

              <div className="flex w-full justify-center relative h-16 opacity-70">
                <div className="absolute top-0 w-px h-8 bg-white/20" />
                <div className="absolute top-8 w-[500px] border-t border-white/20" />
                <div className="absolute top-8 -translate-x-[250px] w-px h-8 bg-white/20">
                  <svg className="absolute -bottom-2 -left-2 w-4 h-4 text-white/50" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
                  </svg>
                </div>
                <div className="absolute top-8 translate-x-[250px] w-px h-8 bg-white/20">
                  <svg className="absolute -bottom-2 -left-2 w-4 h-4 text-white/50" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
                  </svg>
                </div>
              </div>

              <div className="flex items-center justify-between w-[750px]">
                <div className="flex flex-col items-center">
                  <FlowNode icon={Icons.Cloudflare} title="Cloudflare R2" subtitle="S3 Object Storage" iconColorClass="text-orange-400" />
                  <div className="mt-4 text-[10px] text-orange-400/80 font-mono border border-dashed border-orange-500/30 bg-orange-500/5 px-3 py-1.5 rounded-lg flex items-center gap-2">
                    <svg className="w-3 h-3 rotate-180" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
                    </svg>
                    Presigned Uploads
                  </div>
                </div>

                <div className="text-[10px] text-zinc-500 font-mono tracking-wider flex items-center bg-white/5 px-4 py-2 rounded-full border border-white/5">
                  <span className="text-emerald-500">←</span> outbox / events <span className="text-emerald-500">→</span>
                </div>

                <FlowNode icon={Icons.N8N} title="n8n Automations" subtitle="Notificaciones / Ops" iconColorClass="text-rose-400" />
              </div>
            </div>
          </PremiumCard>
        </div>
      )}
    </div>
  );
};
