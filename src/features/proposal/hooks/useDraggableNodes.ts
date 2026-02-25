import { useCallback, useState } from 'react';
import type { PointerEvent as ReactPointerEvent } from 'react';

import { initialNodes } from '../data';
import type { DiagramNodesState } from '../types';

export const useDraggableNodes = (enabled: boolean) => {
  const [nodes, setNodes] = useState<DiagramNodesState>(initialNodes);
  const [draggingId, setDraggingId] = useState<string | null>(null);

  const handlePointerDown = useCallback(
    (event: ReactPointerEvent<HTMLDivElement>, id: string) => {
      if (!enabled) return;

      event.preventDefault();
      event.stopPropagation();

      const target = event.currentTarget;
      target.setPointerCapture(event.pointerId);
      setDraggingId(id);

      const node = nodes[id];
      if (!node) {
        setDraggingId(null);
        return;
      }

      const startX = event.clientX;
      const startY = event.clientY;
      const initialX = node.x;
      const initialY = node.y;

      const onPointerMove = (moveEvent: PointerEvent) => {
        const deltaX = moveEvent.clientX - startX;
        const deltaY = moveEvent.clientY - startY;

        setNodes((prev) => ({
          ...prev,
          [id]: {
            ...prev[id],
            x: initialX + deltaX,
            y: initialY + deltaY,
          },
        }));
      };

      const onPointerUp = () => {
        if (target.hasPointerCapture(event.pointerId)) {
          target.releasePointerCapture(event.pointerId);
        }

        setDraggingId(null);
        window.removeEventListener('pointermove', onPointerMove);
        window.removeEventListener('pointerup', onPointerUp);
      };

      window.addEventListener('pointermove', onPointerMove);
      window.addEventListener('pointerup', onPointerUp);
    },
    [enabled, nodes],
  );

  return {
    nodes,
    draggingId,
    handlePointerDown,
  };
};
