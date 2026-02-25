import { NODE_HEIGHT, NODE_WIDTH } from '../data';
import type { DiagramAnchor, DiagramNode, DiagramPoint } from '../types';

export const getAnchorPoint = (node: DiagramNode, anchor: DiagramAnchor): DiagramPoint => {
  switch (anchor) {
    case 'top':
      return { x: node.x, y: node.y - NODE_HEIGHT / 2 };
    case 'bottom':
      return { x: node.x, y: node.y + NODE_HEIGHT / 2 };
    case 'left':
      return { x: node.x - NODE_WIDTH / 2, y: node.y };
    case 'right':
      return { x: node.x + NODE_WIDTH / 2, y: node.y };
    default:
      return { x: node.x, y: node.y };
  }
};

export const generatePath = (
  start: DiagramPoint,
  end: DiagramPoint,
  fromAnchor: DiagramAnchor,
  toAnchor: DiagramAnchor,
): string => {
  const offset = 80;
  const cp1 = { ...start };
  const cp2 = { ...end };

  if (fromAnchor === 'top') cp1.y -= offset;
  if (fromAnchor === 'bottom') cp1.y += offset;
  if (fromAnchor === 'left') cp1.x -= offset;
  if (fromAnchor === 'right') cp1.x += offset;

  if (toAnchor === 'top') cp2.y -= offset;
  if (toAnchor === 'bottom') cp2.y += offset;
  if (toAnchor === 'left') cp2.x -= offset;
  if (toAnchor === 'right') cp2.x += offset;

  return `M ${start.x} ${start.y} C ${cp1.x} ${cp1.y}, ${cp2.x} ${cp2.y}, ${end.x} ${end.y}`;
};
