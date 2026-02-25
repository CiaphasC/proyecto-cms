import { Icons } from '../icons';
import type { TabItem } from '../types';

export const mainTabs: TabItem[] = [
  { id: 'diagrama', label: 'Arquitectura', icon: Icons.Map },
  { id: 'alcance', label: 'Alcance', icon: Icons.List },
  { id: 'automatizacion', label: 'Automatización', icon: Icons.Zap },
  { id: 'datos', label: 'Datos & API', icon: Icons.Code },
  { id: 'investigacion', label: 'Investigación', icon: Icons.Search },
  { id: 'fases', label: 'Roadmap', icon: Icons.Calendar },
];
