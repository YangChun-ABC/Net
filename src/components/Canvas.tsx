import React, { useEffect, useRef, useCallback } from 'react';
import { Graph, Shape } from '@antv/x6';
import { Selection } from '@antv/x6-plugin-selection';
import { Snapline } from '@antv/x6-plugin-snapline';
import { Keyboard } from '@antv/x6-plugin-keyboard';
import { Clipboard } from '@antv/x6-plugin-clipboard';
import { History } from '@antv/x6-plugin-history';
import { register } from '@antv/x6-react-shape';
import { toPng } from 'html-to-image';
import { useAppStore } from '../store';
import { DEVICE_MAP, type DeviceType, type NodeData, type EdgeData } from '../types';
import NetworkNodeComponent from './NetworkNode';
import ContextMenu from './ContextMenu';

interface CanvasProps {
  graphRef: React.MutableRefObject<Graph | null>;
}

// Wrapper component: receives { node, graph } from x6-react-shape
const NetworkNodeWrapper: React.FC<{ node: any; graph: any }> = ({ node }) => {
  const data = node.getData() as NodeData;
  return <NetworkNodeComponent data={data} />;
};

// Register the custom shape with x6-react-shape
register({
  shape: 'network-node',
  component: NetworkNodeWrapper,
  effect: ['data'],
  width: 120,
  height: 80,
});

const Canvas: React.FC<CanvasProps> = ({ graphRef }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const {
    setGraph,
    setSelectedNodeId,
    setSelectedEdgeId,
    showContextMenu,
    preferences,
  } = useAppStore();

  const handleDrop = useCallback(
    (e: DragEvent) => {
      e.preventDefault();
      const type = e.dataTransfer?.getData('application/nettopo-device') as DeviceType;
      if (!type || !graphRef.current) return;

      const graph = graphRef.current;
      const rect = containerRef.current?.getBoundingClientRect();
      if (!rect) return;

      const scale = graph.zoom();
      const x = (e.clientX - rect.left) / scale;
      const y = (e.clientY - rect.top) / scale;

      const info = DEVICE_MAP[type];
      const nodeData: NodeData = {
        deviceType: type,
        name: info.label,
        ip: '',
        color: info.color,
      };

      const gridSize = preferences.snapToGrid ? preferences.gridSize : 1;
      const snapX = Math.round(x / gridSize) * gridSize;
      const snapY = Math.round(y / gridSize) * gridSize;

      graph.addNode({
        shape: 'network-node',
        x: snapX - 60,
        y: snapY - 40,
        width: 120,
        height: 80,
        data: nodeData,
        attrs: {
          body: {
            fill: 'transparent',
            stroke: 'transparent',
          },
        },
        ports: {
          groups: {
            top: { position: 'top', attrs: { circle: { r: 4, magnet: true, stroke: '#e94560', fill: '#1a1a2e', strokeWidth: 1 } } },
            bottom: { position: 'bottom', attrs: { circle: { r: 4, magnet: true, stroke: '#e94560', fill: '#1a1a2e', strokeWidth: 1 } } },
            left: { position: 'left', attrs: { circle: { r: 4, magnet: true, stroke: '#e94560', fill: '#1a1a2e', strokeWidth: 1 } } },
            right: { position: 'right', attrs: { circle: { r: 4, magnet: true, stroke: '#e94560', fill: '#1a1a2e', strokeWidth: 1 } } },
          },
          items: [
            { id: 'top', group: 'top' },
            { id: 'bottom', group: 'bottom' },
            { id: 'left', group: 'left' },
            { id: 'right', group: 'right' },
          ],
        },
      });
    },
    [graphRef, preferences]
  );

  useEffect(() => {
    if (!containerRef.current) return;

    const graph = new Graph({
      container: containerRef.current,
      autoResize: true,
      panning: { enabled: true },
      mousewheel: { enabled: true, zoomAtMousePosition: true, modifiers: [] },
      grid: {
        visible: true,
        type: 'dot',
        size: preferences.gridSize,
        args: { color: '#0f346040', thickness: 1 },
      },
      background: { color: '#1a1a2e' },
      connecting: {
        router: 'manhattan',
        connector: 'rounded',
        allowBlank: false,
        allowLoop: false,
        allowNode: true,
        allowEdge: false,
        allowPort: true,
        snap: { radius: 20 },
        createEdge() {
          return new Shape.Edge({
            attrs: {
              line: {
                stroke: '#e94560',
                strokeWidth: 2,
                targetMarker: {
                  name: 'classic',
                  size: 8,
                },
              },
            },
            zIndex: 0,
          });
        },
      },
    });

    graph.use(
      new Selection({
        enabled: true,
        multiple: true,
        rubberband: true,
        modifiers: ['shift'],
        showNodeSelectionBox: false,
        showEdgeSelectionBox: false,
      })
    );

    graph.use(new Snapline({ enabled: true }));
    graph.use(new Keyboard({ enabled: true }));
    graph.use(new Clipboard({ enabled: true }));
    graph.use(new History({ enabled: true }));

    // Events
    graph.on('node:click', ({ node }) => {
      setSelectedNodeId(node.id);
      setSelectedEdgeId(null);
    });

    graph.on('edge:click', ({ edge }) => {
      setSelectedEdgeId(edge.id);
      setSelectedNodeId(null);
    });

    graph.on('blank:click', () => {
      setSelectedNodeId(null);
      setSelectedEdgeId(null);
    });

    graph.on('edge:connected', ({ edge }) => {
      const edgeData: EdgeData = {
        lineType: 'solid',
        color: '#e94560',
      };
      edge.setData(edgeData);
    });

    graph.on('node:contextmenu', ({ e, node }) => {
      e.preventDefault();
      showContextMenu(e.clientX, e.clientY, node.id);
    });

    graph.on('edge:contextmenu', ({ e, edge }) => {
      e.preventDefault();
      showContextMenu(e.clientX, e.clientY, undefined, edge.id);
    });

    graph.on('blank:contextmenu', ({ e }) => {
      e.preventDefault();
    });

    // Keyboard shortcuts
    graph.bindKey('ctrl+z', () => {
      graph.undo();
    });

    graph.bindKey('ctrl+shift+z', () => {
      graph.redo();
    });

    graph.bindKey('ctrl+c', () => {
      const cells = graph.getSelectedCells();
      if (cells.length) graph.copy(cells);
    });

    graph.bindKey('ctrl+v', () => {
      if (!graph.isClipboardEmpty()) {
        const cells = graph.paste({ offset: 32 });
        graph.cleanSelection();
        graph.select(cells);
      }
    });

    graph.bindKey('delete', () => {
      const cells = graph.getSelectedCells();
      if (cells.length) graph.removeCells(cells);
    });

    graphRef.current = graph;
    setGraph(graph);

    // Drop handler
    const el = containerRef.current;
    el.addEventListener('dragover', (e) => e.preventDefault());
    el.addEventListener('drop', handleDrop);

    return () => {
      el.removeEventListener('drop', handleDrop);
      graph.dispose();
    };
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <div style={{ position: 'relative', width: '100%', height: '100%' }}>
      <div ref={containerRef} style={{ width: '100%', height: '100%' }} />
      <ContextMenu graph={graphRef.current} />
    </div>
  );
};

export default Canvas;
