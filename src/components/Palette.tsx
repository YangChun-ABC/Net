import React, { useRef } from 'react';
import { Typography } from 'antd';
import { DEVICE_MAP, type DeviceType } from '../types';
import { getDeviceIcon } from './Icons';

const { Text } = Typography;

const DEVICE_ORDER: DeviceType[] = [
  'router', 'switch', 'firewall', 'server', 'database',
  'cloud', 'ap', 'pc', 'laptop', 'phone', 'printer',
];

interface PaletteProps {
  graphRef: React.MutableRefObject<any>;
}

const Palette: React.FC<PaletteProps> = ({ graphRef }) => {
  const dragRef = useRef<{ type: DeviceType; info: typeof DEVICE_MAP[DeviceType] } | null>(null);

  const onDragStart = (e: React.DragEvent, type: DeviceType) => {
    dragRef.current = { type, info: DEVICE_MAP[type] };
    e.dataTransfer.setData('application/nettopo-device', type);
    e.dataTransfer.effectAllowed = 'copy';
  };

  return (
    <div style={{ padding: '12px 8px' }}>
      <Text style={{ color: '#8892a0', fontSize: 11, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.5px', display: 'block', marginBottom: 12, paddingLeft: 4 }}>
        Network Devices
      </Text>
      {DEVICE_ORDER.map((type) => {
        const info = DEVICE_MAP[type];
        return (
          <div
            key={type}
            className="palette-item"
            draggable
            onDragStart={(e) => onDragStart(e, type)}
          >
            <div className="palette-icon">{getDeviceIcon(type, 32, info.color)}</div>
            <span className="palette-label">{info.label}</span>
          </div>
        );
      })}
    </div>
  );
};

export default Palette;
