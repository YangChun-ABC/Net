import React from 'react';
import { Button, Space, Tooltip, Dropdown, Slider } from 'antd';
import {
  UndoOutlined,
  RedoOutlined,
  SaveOutlined,
  FolderOpenOutlined,
  DownloadOutlined,
  UploadOutlined,
  PictureOutlined,
  PartitionOutlined,
  ZoomInOutlined,
  ZoomOutOutlined,
  BorderOutlined,
} from '@ant-design/icons';
import type { Graph } from '@antv/x6';
import { toPng } from 'html-to-image';
import { useAppStore } from '../store';
import { applyDagreLayout } from '../utils/layout';

interface ToolbarProps {
  graphRef: React.MutableRefObject<Graph | null>;
}

const Toolbar: React.FC<ToolbarProps> = ({ graphRef }) => {
  const {
    saveCurrentProject,
    setProjectModalOpen,
    currentProject,
  } = useAppStore();

  const graph = graphRef.current;

  const handleSave = async () => {
    await saveCurrentProject();
  };

  const handleExportJSON = () => {
    if (!graph) return;
    const data = JSON.stringify(graph.toJSON(), null, 2);
    const blob = new Blob([data], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${currentProject?.name || 'topology'}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleImportJSON = () => {
    if (!graph) return;
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = '.json';
    input.onchange = (e) => {
      const file = (e.target as HTMLInputElement).files?.[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = (ev) => {
        try {
          const data = JSON.parse(ev.target?.result as string);
          graph.fromJSON(data);
        } catch (err) {
          console.error('Invalid JSON file');
        }
      };
      reader.readAsText(file);
    };
    input.click();
  };

  const handleExportPNG = async () => {
    if (!graph) return;
    const container = graph.container;
    try {
      const dataUrl = await toPng(container, {
        backgroundColor: '#1a1a2e',
        pixelRatio: 2,
      });
      const a = document.createElement('a');
      a.href = dataUrl;
      a.download = `${currentProject?.name || 'topology'}.png`;
      a.click();
    } catch (err) {
      console.error('Export PNG failed:', err);
    }
  };

  const handleLayout = () => {
    if (!graph) return;
    applyDagreLayout(graph, 'TB');
  };

  const handleZoom = (delta: number) => {
    if (!graph) return;
    const zoom = graph.zoom();
    graph.zoom(zoom + delta);
  };

  const handleFitView = () => {
    if (!graph) return;
    graph.zoomToFit({ padding: 40 });
  };

  const zoomPercent = graph ? Math.round(graph.zoom() * 100) : 100;

  return (
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', width: '100%' }}>
      <Space size={4}>
        <Tooltip title="Undo (Ctrl+Z)">
          <Button size="small" icon={<UndoOutlined />} onClick={() => graph?.undo()} />
        </Tooltip>
        <Tooltip title="Redo (Ctrl+Shift+Z)">
          <Button size="small" icon={<RedoOutlined />} onClick={() => graph?.redo()} />
        </Tooltip>
        <div style={{ width: 1, height: 20, background: '#0f3460', margin: '0 4px' }} />
        <Tooltip title="Save (Ctrl+S)">
          <Button size="small" icon={<SaveOutlined />} onClick={handleSave} />
        </Tooltip>
        <Tooltip title="Projects">
          <Button size="small" icon={<FolderOpenOutlined />} onClick={() => setProjectModalOpen(true)} />
        </Tooltip>
        <div style={{ width: 1, height: 20, background: '#0f3460', margin: '0 4px' }} />
        <Tooltip title="Export JSON">
          <Button size="small" icon={<DownloadOutlined />} onClick={handleExportJSON} />
        </Tooltip>
        <Tooltip title="Import JSON">
          <Button size="small" icon={<UploadOutlined />} onClick={handleImportJSON} />
        </Tooltip>
        <Tooltip title="Export PNG">
          <Button size="small" icon={<PictureOutlined />} onClick={handleExportPNG} />
        </Tooltip>
        <div style={{ width: 1, height: 20, background: '#0f3460', margin: '0 4px' }} />
        <Tooltip title="Auto Layout (dagre)">
          <Button size="small" icon={<PartitionOutlined />} onClick={handleLayout} />
        </Tooltip>
      </Space>

      <Space size={4}>
        <Tooltip title="Zoom Out">
          <Button size="small" icon={<ZoomOutOutlined />} onClick={() => handleZoom(-0.1)} />
        </Tooltip>
        <span style={{ color: '#8892a0', fontSize: 12, minWidth: 40, textAlign: 'center' }}>
          {zoomPercent}%
        </span>
        <Tooltip title="Zoom In">
          <Button size="small" icon={<ZoomInOutlined />} onClick={() => handleZoom(0.1)} />
        </Tooltip>
        <Tooltip title="Fit View">
          <Button size="small" icon={<BorderOutlined />} onClick={handleFitView} />
        </Tooltip>
      </Space>
    </div>
  );
};

export default Toolbar;
