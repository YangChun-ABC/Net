import React, { useRef, useEffect } from 'react';
import { Layout, Typography } from 'antd';
import type { Graph } from '@antv/x6';
import Palette from './components/Palette';
import Canvas from './components/Canvas';
import PropertyPanel from './components/PropertyPanel';
import Toolbar from './components/Toolbar';
import ProjectModal from './components/ProjectModal';
import { useAppStore } from './store';

const { Header, Sider, Content } = Layout;
const { Text } = Typography;

const App: React.FC = () => {
  const graphRef = useRef<Graph | null>(null);
  const {
    selectedNodeId,
    selectedEdgeId,
    loadProjects,
    graph,
    currentProject,
  } = useAppStore();

  useEffect(() => {
    loadProjects();
  }, [loadProjects]);

  // Ctrl+S save shortcut
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.ctrlKey && e.key === 's') {
        e.preventDefault();
        useAppStore.getState().saveCurrentProject();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <Layout style={{ width: '100vw', height: '100vh', overflow: 'hidden' }}>
      {/* Left sidebar - Palette */}
      <Sider
        width={200}
        theme="dark"
        style={{ overflow: 'auto', height: '100%' }}
      >
        <div style={{ padding: '12px 16px', borderBottom: '1px solid #0f3460' }}>
          <Text style={{ color: '#e94560', fontWeight: 700, fontSize: 16 }}>
            🔗 NetTopo
          </Text>
        </div>
        <Palette graphRef={graphRef} />
      </Sider>

      {/* Main content area */}
      <Layout>
        {/* Top toolbar */}
        <Header style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
          <Toolbar graphRef={graphRef} />
          {currentProject && (
            <Text style={{ color: '#8892a0', fontSize: 12, whiteSpace: 'nowrap' }}>
              📁 {currentProject.name}
            </Text>
          )}
        </Header>

        {/* Canvas */}
        <Content style={{ position: 'relative', overflow: 'hidden' }}>
          <Canvas graphRef={graphRef} />
        </Content>
      </Layout>

      {/* Right sidebar - Properties */}
      <Sider
        width={260}
        theme="dark"
        style={{ overflow: 'auto', height: '100%' }}
        collapsible
        reverseArrow
        collapsedWidth={0}
      >
        <div style={{ padding: '12px 16px', borderBottom: '1px solid #0f3460' }}>
          <Text style={{ color: '#8892a0', fontWeight: 600, fontSize: 13 }}>
            Properties
          </Text>
        </div>
        <PropertyPanel
          graph={graph}
          selectedNodeId={selectedNodeId}
          selectedEdgeId={selectedEdgeId}
        />
      </Sider>

      {/* Project modal */}
      <ProjectModal graph={graphRef.current} />
    </Layout>
  );
};

export default App;
