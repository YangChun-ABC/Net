import Dexie, { type Table } from 'dexie';
import type { ProjectData } from '../types';

class TopologyDB extends Dexie {
  projects!: Table<ProjectData, string>;

  constructor() {
    super('NetworkTopologyDB');
    this.version(1).stores({
      projects: 'id, name, createdAt, updatedAt',
    });
  }
}

export const db = new TopologyDB();

export async function saveProject(project: ProjectData): Promise<void> {
  await db.projects.put(project);
}

export async function getProject(id: string): Promise<ProjectData | undefined> {
  return db.projects.get(id);
}

export async function getAllProjects(): Promise<ProjectData[]> {
  return db.projects.orderBy('updatedAt').reverse().toArray();
}

export async function deleteProject(id: string): Promise<void> {
  await db.projects.delete(id);
}

export async function createProject(name: string, graphData: string): Promise<ProjectData> {
  const project: ProjectData = {
    id: crypto.randomUUID(),
    name,
    graphData,
    createdAt: Date.now(),
    updatedAt: Date.now(),
  };
  await db.projects.put(project);
  return project;
}
