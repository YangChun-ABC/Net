import React from 'react';
import { Input, Select, Typography, Divider, ColorPicker, Button } from 'antd';
import { DeleteOutlined } from '@ant-design/icons';
import type { Graph, Node, Edge } from '@antv/x6';
import type { NodeData, EdgeData, DeviceType } from '../types';
import { DEVICE_MAP } from '../types';

const { Text } = Typography;

interface PropertyPanelProps {
  graph: Graph | null;
  selectedNodeId: string | null;
  selectedEdgeId: string | null;
}

const PropertyPanel: React.FC<PropertyPanelProps> = ({ graph, selectedNodeId, selectedEdgeId }) => {
  if (!graph) {
    return (
      <div className="property-panel" style={{ padding: 16 }}>
        <Text style={{ color: '#8892a0' }}>No graph loaded</Text>
      </div>
    );
  }

  if (selectedNodeId) {
    const node = graph.getCellById(selectedNodeId) as Node | undefined;
    if (!node || !node.isNode()) return null;
    const data = node.getData() as NodeData;

    const updateNode = (key: string, value: string) => {
      const newData = { ...data, [key]: value };
      node.setData(newData);
      // Update the view
      if (key === 'name' || key === 'ip' || key === 'color') {
        node.prop('attrs/label/text', newData.name);
      }
    };

    return (
      <div className="property-panel">
        <div className="property-group">
          <div className="property-group-title">Node Properties</div>
          <div className="property-row">
            <span className="property-label">Name</span>
            <div className="property-value">
              <Input
                size="small"
                value={data.name}
                onChange={(e) => updateNode('name', e.target.value)}
              />
            </div>
          </div>
          <div className="property-row">
            <span className="property-label">IP Address</span>
            <div className="property-value">
              <Input
                size="small"
                value={data.ip}
                placeholder="e.g. 192.168.1.1"
                onChange={(e) => updateNode('ip', e.target.value)}
              />
            </div>
          </div>
          <div className="property-row">
            <span className="property-label">Device</span>
            <div className="property-value">
              <Select
                size="small"
                value={data.deviceType}
                style={{ width: '100%' }}
                onChange={(v) => updateNode('deviceType', v)}
              >
                {Object.entries(DEVICE_MAP).map(([key, val]) => (
                  <Select.Option key={key} value={key}>{val.label}</Select.Option>
                ))}
              </Select>
            </div>
          </div>
          <div className="property-row">
            <span className="property-label">Color</span>
            <div className="property-value">
              <ColorPicker
                size="small"
                value={data.color}
                onChange={(c) => updateNode('color', c.toHexString())}
              />
            </div>
          </div>
          <div className="property-row">
            <span className="property-label">Description</span>
            <div className="property-value">
              <Input.TextArea
                size="small"
                value={data.description || ''}
                rows={2}
                onChange={(e) => updateNode('description', e.target.value)}
              />
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (selectedEdgeId) {
    const edge = graph.getCellById(selectedEdgeId) as Edge | undefined;
    if (!edge || !edge.isEdge()) return null;
    const data = (edge.getData() || {}) as EdgeData;

    const updateEdge = (key: string, value: string) => {
      const newData = { ...data, [key]: value };
      edge.setData(newData);
      if (key === 'label') {
        edge.setLabels([value]);
      }
      if (key === 'lineType') {
        edge.attr('line/strokeDasharray', value === 'dashed' ? '5 5' : '');
      }
      if (key === 'color') {
        edge.attr('line/stroke', value);
      }
    };

    return (
      <div className="property-panel">
        <div className="property-group">
          <div className="property-group-title">Edge Properties</div>
          <div className="property-row">
            <span className="property-label">Label</span>
            <div className="property-value">
              <Input
                size="small"
                value={data.label || ''}
                onChange={(e) => updateEdge('label', e.target.value)}
              />
            </div>
          </div>
          <div className="property-row">
            <span className="property-label">Bandwidth</span>
            <div className="property-value">
              <Input
                size="small"
                value={data.bandwidth || ''}
                placeholder="e.g. 1Gbps"
                onChange={(e) => updateEdge('bandwidth', e.target.value)}
              />
            </div>
          </div>
          <div className="property-row">
            <span className="property-label">Line Style</span>
            <div className="property-value">
              <Select
                size="small"
                value={data.lineType || 'solid'}
                style={{ width: '100%' }}
                onChange={(v) => updateEdge('lineType', v)}
              >
                <Select.Option value="solid">Solid</Select.Option>
                <Select.Option value="dashed">Dashed</Select.Option>
              </Select>
            </div>
          </div>
          <div className="property-row">
            <span className="property-label">Color</span>
            <div className="property-value">
              <ColorPicker
                size="small"
                value={data.color || '#e94560'}
                onChange={(c) => updateEdge('color', c.toHexString())}
              />
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="property-panel" style={{ padding: 16 }}>
      <Text style={{ color: '#8892a0', fontSize: 13 }}>
        Select a node or edge to view properties
      </Text>
    </div>
  );
};

export default PropertyPanel;
