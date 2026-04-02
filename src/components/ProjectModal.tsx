import React, { useState } from 'react';
import { Modal, List, Button, Input, Typography, Popconfirm, Empty } from 'antd';
import { DeleteOutlined, FolderOpenOutlined, PlusOutlined } from '@ant-design/icons';
import { useAppStore } from '../store';
import type { Graph } from '@antv/x6';

const { Text } = Typography;

interface ProjectModalProps {
  graph: Graph | null;
}

const ProjectModal: React.FC<ProjectModalProps> = ({ graph }) => {
  const {
    projectModalOpen,
    setProjectModalOpen,
    projects,
    createProject,
    deleteProject,
    setCurrentProject,
    loadProjects,
  } = useAppStore();
  const [newName, setNewName] = useState('');
  const [creating, setCreating] = useState(false);

  const handleCreate = async () => {
    if (!newName.trim()) return;
    setCreating(true);
    try {
      const graphData = graph ? JSON.stringify(graph.toJSON()) : '{"cells":[]}';
      const project = await createProject(newName.trim(), graphData);
      setCurrentProject(project);
      setNewName('');
      setProjectModalOpen(false);
    } finally {
      setCreating(false);
    }
  };

  const handleOpen = (id: string) => {
    const project = projects.find((p) => p.id === id);
    if (project && graph) {
      graph.fromJSON(JSON.parse(project.graphData));
      setCurrentProject(project);
      setProjectModalOpen(false);
    }
  };

  const handleDelete = async (id: string) => {
    await deleteProject(id);
  };

  return (
    <Modal
      title="Project Manager"
      open={projectModalOpen}
      onCancel={() => setProjectModalOpen(false)}
      footer={null}
      width={520}
    >
      <div style={{ marginBottom: 16, display: 'flex', gap: 8 }}>
        <Input
          placeholder="New project name"
          value={newName}
          onChange={(e) => setNewName(e.target.value)}
          onPressEnter={handleCreate}
        />
        <Button
          type="primary"
          icon={<PlusOutlined />}
          onClick={handleCreate}
          loading={creating}
          disabled={!newName.trim()}
        >
          Create
        </Button>
      </div>

      {projects.length === 0 ? (
        <Empty description="No projects yet" />
      ) : (
        <List
          dataSource={projects}
          renderItem={(project) => (
            <List.Item
              actions={[
                <Button
                  key="open"
                  type="link"
                  icon={<FolderOpenOutlined />}
                  onClick={() => handleOpen(project.id)}
                >
                  Open
                </Button>,
                <Popconfirm
                  key="delete"
                  title="Delete this project?"
                  onConfirm={() => handleDelete(project.id)}
                >
                  <Button type="link" danger icon={<DeleteOutlined />}>
                    Delete
                  </Button>
                </Popconfirm>,
              ]}
            >
              <List.Item.Meta
                title={<Text style={{ color: '#eaeaea' }}>{project.name}</Text>}
                description={
                  <Text style={{ color: '#8892a0', fontSize: 12 }}>
                    Updated: {new Date(project.updatedAt).toLocaleString()}
                  </Text>
                }
              />
            </List.Item>
          )}
        />
      )}
    </Modal>
  );
};

export default ProjectModal;
