import { create } from 'zustand';
import { immer } from 'zustand/middleware/immer';
import type { Graph } from '@antv/x6';
import type { ProjectData, AppPreferences, ContextMenuState } from '../types';
import { getAllProjects, saveProject, deleteProject as deleteProjectFromDb, createProject as createProjectInDb } from '../utils/db';

interface AppState {
  // Graph reference
  graph: Graph | null;
  setGraph: (graph: Graph) => void;

  // Current project
  currentProject: ProjectData | null;
  setCurrentProject: (project: ProjectData | null) => void;

  // Projects list
  projects: ProjectData[];
  loadProjects: () => Promise<void>;
  createProject: (name: string, graphData: string) => Promise<ProjectData>;
  deleteProject: (id: string) => Promise<void>;
  saveCurrentProject: () => Promise<void>;

  // Selected elements
  selectedNodeId: string | null;
  selectedEdgeId: string | null;
  setSelectedNodeId: (id: string | null) => void;
  setSelectedEdgeId: (id: string | null) => void;

  // Context menu
  contextMenu: ContextMenuState;
  showContextMenu: (x: number, y: number, nodeId?: string, edgeId?: string) => void;
  hideContextMenu: () => void;

  // Preferences
  preferences: AppPreferences;
  setPreferences: (prefs: Partial<AppPreferences>) => void;

  // UI state
  projectModalOpen: boolean;
  setProjectModalOpen: (open: boolean) => void;
}

const DEFAULT_PREFS: AppPreferences = {
  gridSize: 10,
  snapToGrid: true,
  showMinimap: true,
  currentProjectId: null,
};

function loadPreferences(): AppPreferences {
  try {
    const stored = localStorage.getItem('nettopo-prefs');
    if (stored) return { ...DEFAULT_PREFS, ...JSON.parse(stored) };
  } catch {}
  return DEFAULT_PREFS;
}

function savePreferences(prefs: AppPreferences) {
  localStorage.setItem('nettopo-prefs', JSON.stringify(prefs));
}

export const useAppStore = create<AppState>()(
  immer((set, get) => ({
    graph: null,
    setGraph: (graph) => set({ graph }),

    currentProject: null,
    setCurrentProject: (project) => {
      set({ currentProject: project });
      if (project) {
        const prefs = get().preferences;
        savePreferences({ ...prefs, currentProjectId: project.id });
      }
    },

    projects: [],
    loadProjects: async () => {
      const projects = await getAllProjects();
      set({ projects });
    },

    createProject: async (name, graphData) => {
      const project = await createProjectInDb(name, graphData);
      set((s) => {
        s.projects.unshift(project);
        s.currentProject = project;
      });
      return project;
    },

    deleteProject: async (id) => {
      await deleteProjectFromDb(id);
      set((s) => {
        s.projects = s.projects.filter((p) => p.id !== id);
        if (s.currentProject?.id === id) {
          s.currentProject = null;
        }
      });
    },

    saveCurrentProject: async () => {
      const { currentProject, graph } = get();
      if (!currentProject || !graph) return;
      const graphData = JSON.stringify(graph.toJSON());
      const updated = { ...currentProject, graphData, updatedAt: Date.now() };
      await saveProject(updated);
      set({ currentProject: updated });
    },

    selectedNodeId: null,
    selectedEdgeId: null,
    setSelectedNodeId: (id) => set({ selectedNodeId: id, selectedEdgeId: null }),
    setSelectedEdgeId: (id) => set({ selectedEdgeId: id, selectedNodeId: null }),

    contextMenu: { visible: false, x: 0, y: 0 },
    showContextMenu: (x, y, nodeId, edgeId) =>
      set({ contextMenu: { visible: true, x, y, nodeId, edgeId } }),
    hideContextMenu: () =>
      set({ contextMenu: { visible: false, x: 0, y: 0 } }),

    preferences: loadPreferences(),
    setPreferences: (prefs) =>
      set((s) => {
        Object.assign(s.preferences, prefs);
        savePreferences(s.preferences);
      }),

    projectModalOpen: false,
    setProjectModalOpen: (open) => set({ projectModalOpen: open }),
  }))
);
