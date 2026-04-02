export type DeviceType =
  | 'router'
  | 'switch'
  | 'server'
  | 'pc'
  | 'firewall'
  | 'cloud'
  | 'database'
  | 'laptop'
  | 'phone'
  | 'printer'
  | 'ap';

export interface DeviceInfo {
  type: DeviceType;
  label: string;
  color: string;
}

export const DEVICE_MAP: Record<DeviceType, DeviceInfo> = {
  router: { type: 'router', label: 'Router', color: '#4fc3f7' },
  switch: { type: 'switch', label: 'Switch', color: '#81c784' },
  server: { type: 'server', label: 'Server', color: '#ffb74d' },
  pc: { type: 'pc', label: 'PC', color: '#9575cd' },
  firewall: { type: 'firewall', label: 'Firewall', color: '#e94560' },
  cloud: { type: 'cloud', label: 'Cloud', color: '#4dd0e1' },
  database: { type: 'database', label: 'Database', color: '#ff8a65' },
  laptop: { type: 'laptop', label: 'Laptop', color: '#aed581' },
  phone: { type: 'phone', label: 'Phone', color: '#f06292' },
  printer: { type: 'printer', label: 'Printer', color: '#bcaaa4' },
  ap: { type: 'ap', label: 'WiFi AP', color: '#ce93d8' },
};

export interface ProjectData {
  id: string;
  name: string;
  graphData: string; // JSON serialized graph
  createdAt: number;
  updatedAt: number;
}

export interface NodeData {
  deviceType: DeviceType;
  name: string;
  ip: string;
  color: string;
  description?: string;
}

export interface EdgeData {
  label?: string;
  bandwidth?: string;
  lineType: 'solid' | 'dashed';
  color: string;
}

export interface ContextMenuState {
  visible: boolean;
  x: number;
  y: number;
  nodeId?: string;
  edgeId?: string;
}

export interface AppPreferences {
  gridSize: number;
  snapToGrid: boolean;
  showMinimap: boolean;
  currentProjectId: string | null;
}
