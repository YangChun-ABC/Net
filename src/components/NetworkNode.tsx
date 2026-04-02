import React from 'react';
import { getDeviceIcon } from './Icons';
import type { NodeData } from '../types';

interface NetworkNodeProps {
  data: NodeData;
}

const NetworkNodeComponent: React.FC<NetworkNodeProps> = ({ data }) => {
  const { deviceType, name, ip, color } = data;

  return (
    <div
      className="network-node"
      style={{
        background: `${color}15`,
        border: `1.5px solid ${color}60`,
      }}
    >
      <div className="node-icon">{getDeviceIcon(deviceType, 36, color)}</div>
      <div className="node-label" title={name}>{name}</div>
      {ip && <div className="node-ip">{ip}</div>}
    </div>
  );
};

export default NetworkNodeComponent;
