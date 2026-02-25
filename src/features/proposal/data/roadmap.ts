import { Icons } from '../icons';
import type { IconComponent } from '../types';

export type RoadmapPhase = {
  f: string;
  t: string;
  d: string;
  icon: IconComponent;
};

export const roadmapPhases: RoadmapPhase[] = [
  { f: 'F0', t: 'Setup & Contratos', d: '2 días', icon: Icons.Code },
  { f: 'F1', t: 'Infraestructura Base', d: '2 días', icon: Icons.Docker },
  { f: 'F2', t: 'Core API NestJS', d: '7 días', icon: Icons.NestJS },
  { f: 'F3', t: 'Estudio CMS', d: '5 días', icon: Icons.Database },
  { f: 'F4', t: 'Web Pública Next', d: '6 días', icon: Icons.Nextjs },
  { f: 'F5', t: 'Storage (R2)', d: '2 días', icon: Icons.Cloudflare },
  { f: 'F6', t: 'n8n & Webhooks', d: '4 días', icon: Icons.N8N },
  { f: 'F7', t: 'Marketing (GA4)', d: '3 días', icon: Icons.GA4 },
  { f: 'F8', t: 'Go-Live / QA', d: '4 días', icon: Icons.Vercel },
];
