import React, { useEffect, useRef } from 'react';
import type { Graph } from '@antv/x6';
import { useAppStore } from '../store';

interface ContextMenuProps {
  graph: Graph | null;
}

const ContextMenu: React.FC<ContextMenuProps> = ({ graph }) => {
  const { contextMenu, hideContextMenu } = useAppStore();
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        hideContextMenu();
      }
    };
    if (contextMenu.visible) {
      document.addEventListener('mousedown', handleClick);
    }
    return () => document.removeEventListener('mousedown', handleClick);
  }, [contextMenu.visible, hideContextMenu]);

  if (!contextMenu.visible || !graph) return null;

  const { nodeId, edgeId, x, y } = contextMenu;

  const handleAction = (action: string) => {
    hideContextMenu();

    if (nodeId) {
      const node = graph.getCellById(nodeId);
      if (!node) return;

      switch (action) {
        case 'copy':
          graph.copy([node]);
          break;
        case 'delete':
          node.remove();
          break;
        case 'toFront':
          node.toFront();
          break;
        case 'toBack':
          node.toBack();
          break;
      }
    }

    if (edgeId) {
      const edge = graph.getCellById(edgeId);
      if (!edge) return;

      switch (action) {
        case 'delete':
          edge.remove();
          break;
      }
    }
  };

  const items = nodeId
    ? [
        { key: 'copy', label: 'Copy' },
        { key: 'delete', label: 'Delete', danger: true },
        { divider: true },
        { key: 'toFront', label: 'Bring to Front' },
        { key: 'toBack', label: 'Send to Back' },
      ]
    : edgeId
    ? [{ key: 'delete', label: 'Delete', danger: true }]
    : [];

  return (
    <div
      ref={menuRef}
      className="context-menu"
      style={{ left: x, top: y }}
    >
      {items.map((item, i) =>
        'divider' in item && item.divider ? (
          <div key={i} className="context-menu-divider" />
        ) : (
          <div
            key={item.key}
            className="context-menu-item"
            style={item.danger ? { color: '#e94560' } : undefined}
            onClick={() => handleAction(item.key!)}
          >
            {item.label}
          </div>
        )
      )}
    </div>
  );
};

export default ContextMenu;
