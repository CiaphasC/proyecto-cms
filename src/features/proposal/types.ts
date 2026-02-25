import type { ComponentType, ReactNode } from 'react';

export type IconProps = {
  size?: number;
  className?: string;
};

export type IconComponent = ComponentType<IconProps>;

export type MainTabId =
  | 'diagrama'
  | 'alcance'
  | 'automatizacion'
  | 'datos'
  | 'investigacion'
  | 'fases';

export type ArchitectureSubTabId = 'interactivo' | 'estaticos';

export type DiagramAnchor = 'top' | 'bottom' | 'left' | 'right';

export type DiagramNode = {
  id: string;
  x: number;
  y: number;
  title: string;
  subtitle: string;
  icon: IconComponent;
  tags: string[];
  color: string;
  iconColor?: string;
};

export type DiagramNodesState = Record<string, DiagramNode>;

export type DiagramEdge = {
  id: string;
  from: string;
  to: string;
  fromAnchor: DiagramAnchor;
  toAnchor: DiagramAnchor;
  animated: boolean;
};

export type TabItem = {
  id: MainTabId;
  label: string;
  icon: IconComponent;
};

export type PremiumCardProps = {
  children: ReactNode;
  className?: string;
  title?: string;
  icon?: IconComponent;
};

export type FlowArrowProps = {
  vertical?: boolean;
  color?: string;
  glow?: boolean;
};

export type FlowNodeProps = {
  title: string;
  subtitle?: string;
  colorClass?: string;
  borderClass?: string;
  iconColorClass?: string;
  icon?: IconComponent;
  main?: boolean;
};

export type DiagramPoint = {
  x: number;
  y: number;
};
