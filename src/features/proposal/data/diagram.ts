import { Icons } from '../icons';
import type { DiagramEdge, DiagramNodesState } from '../types';

export const NODE_WIDTH = 310;
export const NODE_HEIGHT = 110;

export const initialNodes: DiagramNodesState = {
  web: {
    id: 'web',
    x: 200,
    y: 150,
    title: 'Web Pública',
    subtitle: 'Next.js (Vercel)',
    icon: Icons.Vercel,
    tags: ['GA4', 'Meta Pixel'],
    color: 'from-blue-500 to-blue-700',
  },
  cms: {
    id: 'cms',
    x: 800,
    y: 150,
    title: 'CMS Admin',
    subtitle: 'Gestión Centralizada',
    icon: Icons.Nextjs,
    tags: ['Sin Código'],
    color: 'from-slate-100 to-slate-300',
    iconColor: 'text-slate-900',
  },
  api: {
    id: 'api',
    x: 500,
    y: 350,
    title: 'API NestJS Central',
    subtitle: 'Koyeb / Hostinger VPS',
    icon: Icons.NestJS,
    tags: ['Auth', 'Reglas'],
    color: 'from-emerald-400 to-teal-500',
  },
  gateway: {
    id: 'gateway',
    x: 200,
    y: 550,
    title: 'Pasarela de Pago',
    subtitle: 'Yape, Plin, Tarjetas',
    icon: Icons.Stripe,
    tags: ['Webhooks Firmados'],
    color: 'from-violet-500 to-purple-600',
  },
  db_storage: {
    id: 'db_storage',
    x: 800,
    y: 550,
    title: 'TiDB Cloud + R2',
    subtitle: 'Datos relacionales & Media',
    icon: Icons.TiDB,
    tags: ['SQL', 'S3 Endpoint'],
    color: 'from-indigo-500 to-blue-600',
  },
  outbox: {
    id: 'outbox',
    x: 500,
    y: 550,
    title: 'Outbox Events',
    subtitle: 'Cola de Mensajería',
    icon: Icons.Database,
    tags: ['Patrón Confiable'],
    color: 'from-orange-400 to-orange-500',
  },
  n8n: {
    id: 'n8n',
    x: 500,
    y: 750,
    title: 'n8n Automations',
    subtitle: 'Emails, Alertas, Meta Sync',
    icon: Icons.N8N,
    tags: ['Hostinger VPS'],
    color: 'from-rose-400 to-red-500',
  },
};

export const edgesData: DiagramEdge[] = [
  { id: 'e1', from: 'web', to: 'api', fromAnchor: 'bottom', toAnchor: 'top', animated: true },
  { id: 'e2', from: 'cms', to: 'api', fromAnchor: 'bottom', toAnchor: 'top', animated: true },
  { id: 'e3', from: 'api', to: 'gateway', fromAnchor: 'left', toAnchor: 'top', animated: false },
  { id: 'e4', from: 'gateway', to: 'api', fromAnchor: 'right', toAnchor: 'bottom', animated: true },
  { id: 'e5', from: 'api', to: 'db_storage', fromAnchor: 'right', toAnchor: 'top', animated: true },
  { id: 'e6', from: 'api', to: 'outbox', fromAnchor: 'bottom', toAnchor: 'top', animated: true },
  { id: 'e7', from: 'outbox', to: 'n8n', fromAnchor: 'bottom', toAnchor: 'top', animated: true },
];
