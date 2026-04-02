import dagre from 'dagre';
import type { Graph } from '@antv/x6';

export function applyDagreLayout(graph: Graph, direction: 'TB' | 'LR' = 'TB') {
  const nodes = graph.getNodes();
  const edges = graph.getEdges();

  if (nodes.length === 0) return;

  const g = new dagre.graphlib.Graph();
  g.setGraph({
    rankdir: direction,
    nodesep: 60,
    ranksep: 80,
    marginx: 40,
    marginy: 40,
  });
  g.setDefaultEdgeLabel(() => ({}));

  nodes.forEach((node) => {
    const size = node.getSize();
    g.setNode(node.id, { width: size.width || 120, height: size.height || 80 });
  });

  edges.forEach((edge) => {
    const source = edge.getSourceCellId();
    const target = edge.getTargetCellId();
    if (source && target) {
      g.setEdge(source, target);
    }
  });

  dagre.layout(g);

  graph.batchUpdate(() => {
    g.nodes().forEach((id) => {
      const node = graph.getCellById(id);
      if (node && node.isNode()) {
        const pos = g.node(id);
        const size = node.getSize();
        node.setPosition(pos.x - size.width / 2, pos.y - size.height / 2);
      }
    });
  });
}
